import { app } from 'electron'
import { spawn, type ChildProcessWithoutNullStreams } from 'node:child_process'
import { writeFileSync } from 'node:fs'
import path from 'node:path'
import { createInterface } from 'node:readline'

// Windows-only meeting / focus detection. On macOS and Linux every check
// reports "not busy", so the timer behaves exactly as before.
//
// No native dependency on purpose: a small PowerShell helper compiles the C#
// below once and answers each query with two flags, so the build stays
// identical on every platform. The helper is a readable .ps1 file in the
// app's data folder, started with -File: an inline -EncodedCommand would do
// the same, but security tools flag it as suspicious.
//
// call:  an app is recording from a microphone (Core Audio capture sessions:
//        Teams, Zoom, Meet in a browser, muted or not), or the registry
//        ConsentStore marks the microphone or camera as in use. Current
//        Windows 11 builds no longer update the registry while a device is in
//        use, but it is still the only camera signal.
// focus: SHQueryUserNotificationState reports presentation mode or a
//        full-screen app.
//
// Only states are read; no audio or video is ever opened.

export type BusyReason = 'call' | 'focus'

export const meetingDetectionSupported = process.platform === 'win32'
const CHECK_TIMEOUT_MS = 5000
// Outlasts the 1-minute rechecks and the 2-minute buffer while a break is held.
const HELPER_IDLE_MS = 3 * 60_000

const HELPER_SCRIPT = `# FlowBreak meeting detection helper. Written by FlowBreak on each start; safe to delete.
# Answers each line on stdin with "<focus> <call>" (1 or 0):
#   focus = presentation mode or a full-screen app
#   call  = an app is recording from a microphone, or Windows marks the
#           microphone or camera as in use
# It only reads these states. It never opens audio or video and sends nothing anywhere.
$ErrorActionPreference = 'Stop'
Add-Type -TypeDefinition @'
using System;
using System.Runtime.InteropServices;
using Microsoft.Win32;

namespace FlowBreak {
  [ComImport, Guid("BCDE0395-E52F-467C-8E3D-C4579291692E")]
  class MMDeviceEnumeratorCom {}

  [Guid("A95664D2-9614-4F35-A746-DE8DB63617E6"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
  interface IMMDeviceEnumerator {
    [PreserveSig] int EnumAudioEndpoints(int dataFlow, int stateMask, out IMMDeviceCollection devices);
  }

  [Guid("0BD7A1BE-7A1A-44DB-8397-CC5392387B5E"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
  interface IMMDeviceCollection {
    [PreserveSig] int GetCount(out int count);
    [PreserveSig] int Item(int index, out IMMDevice device);
  }

  [Guid("D666063F-1587-4E43-81F1-B948E807363F"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
  interface IMMDevice {
    [PreserveSig] int Activate(ref Guid iid, int clsCtx, IntPtr activationParams,
      [MarshalAs(UnmanagedType.IUnknown)] out object iface);
  }

  [Guid("77AA99A0-1BD6-484F-8BC7-2C654C9A9B6F"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
  interface IAudioSessionManager2 {
    [PreserveSig] int GetAudioSessionControl(IntPtr sessionGuid, int flags, out IntPtr control);
    [PreserveSig] int GetSimpleAudioVolume(IntPtr sessionGuid, int flags, out IntPtr volume);
    [PreserveSig] int GetSessionEnumerator(out IAudioSessionEnumerator sessions);
  }

  [Guid("E2F5BB11-0570-40CA-ACDD-3AA01277DEE8"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
  interface IAudioSessionEnumerator {
    [PreserveSig] int GetCount(out int count);
    [PreserveSig] int GetSession(int index, out IAudioSessionControl2 session);
  }

  [Guid("BFB7FF88-7239-4FC9-8FA2-07C950BE9C6D"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)]
  interface IAudioSessionControl2 {
    [PreserveSig] int GetState(out int state);
    [PreserveSig] int GetDisplayName(out IntPtr name);
    [PreserveSig] int SetDisplayName(IntPtr name, IntPtr eventContext);
    [PreserveSig] int GetIconPath(out IntPtr path);
    [PreserveSig] int SetIconPath(IntPtr path, IntPtr eventContext);
    [PreserveSig] int GetGroupingParam(out Guid grouping);
    [PreserveSig] int SetGroupingParam(IntPtr grouping, IntPtr eventContext);
    [PreserveSig] int RegisterAudioSessionNotification(IntPtr client);
    [PreserveSig] int UnregisterAudioSessionNotification(IntPtr client);
    [PreserveSig] int GetSessionIdentifier(out IntPtr id);
    [PreserveSig] int GetSessionInstanceIdentifier(out IntPtr id);
    [PreserveSig] int GetProcessId(out uint pid);
  }

  public static class Detect {
    [DllImport("shell32.dll")]
    static extern int SHQueryUserNotificationState(out int state);

    const string ConsentStore = @"Software\\Microsoft\\Windows\\CurrentVersion\\CapabilityAccessManager\\ConsentStore\\";
    static IMMDeviceEnumerator enumerator;

    // Answers each line on stdin with "<focus> <call>" (1 or 0). Ends at EOF.
    public static void Serve() {
      while (Console.ReadLine() != null)
        Console.WriteLine("{0} {1}", Flag(Focus), Flag(Call));
    }

    // A failing check counts as "not busy", so detection never blocks breaks.
    static int Flag(Func<bool> check) {
      try { return check() ? 1 : 0; } catch { return 0; }
    }

    // Anything but QUNS_ACCEPTS_NOTIFICATIONS (5); 0 means the query failed.
    static bool Focus() {
      int state;
      return SHQueryUserNotificationState(out state) == 0 && state != 0 && state != 5;
    }

    static bool Call() {
      return MicRecording() || ConsentInUse("microphone") || ConsentInUse("webcam");
    }

    static bool MicRecording() {
      if (enumerator == null) enumerator = (IMMDeviceEnumerator)(new MMDeviceEnumeratorCom());
      IMMDeviceCollection devices;
      if (enumerator.EnumAudioEndpoints(1 /* eCapture */, 1 /* DEVICE_STATE_ACTIVE */, out devices) != 0) return false;
      try {
        int count;
        devices.GetCount(out count);
        for (int i = 0; i < count; i++) {
          if (DeviceRecording(devices, i)) return true;
        }
        return false;
      } finally { Release(devices); }
    }

    static bool DeviceRecording(IMMDeviceCollection devices, int index) {
      IMMDevice device = null;
      object manager = null;
      IAudioSessionEnumerator sessions = null;
      try {
        if (devices.Item(index, out device) != 0) return false;
        Guid iid = typeof(IAudioSessionManager2).GUID;
        if (device.Activate(ref iid, 23 /* CLSCTX_ALL */, IntPtr.Zero, out manager) != 0) return false;
        if (((IAudioSessionManager2)manager).GetSessionEnumerator(out sessions) != 0) return false;
        int count;
        sessions.GetCount(out count);
        for (int j = 0; j < count; j++) {
          IAudioSessionControl2 session;
          if (sessions.GetSession(j, out session) != 0) continue;
          try {
            int state;
            uint pid;
            session.GetState(out state);
            session.GetProcessId(out pid);
            // Process 0 is the Windows system sounds session.
            if (state == 1 /* AudioSessionStateActive */ && pid != 0) return true;
          } finally { Release(session); }
        }
        return false;
      } finally {
        Release(sessions);
        Release(manager);
        Release(device);
      }
    }

    // An app holds the device while LastUsedTimeStart is set and LastUsedTimeStop is 0.
    static bool ConsentInUse(string device) {
      using (RegistryKey key = Registry.CurrentUser.OpenSubKey(ConsentStore + device)) {
        return key != null && AnyAppInUse(key);
      }
    }

    // Store apps sit directly under the device key, desktop apps under NonPackaged.
    static bool AnyAppInUse(RegistryKey key) {
      foreach (string name in key.GetSubKeyNames()) {
        using (RegistryKey app = key.OpenSubKey(name)) {
          if (app == null) continue;
          object start = app.GetValue("LastUsedTimeStart");
          object stop = app.GetValue("LastUsedTimeStop");
          if (start is long && (long)start > 0 && stop is long && (long)stop == 0) return true;
          if (AnyAppInUse(app)) return true;
        }
      }
      return false;
    }

    static void Release(object comObject) {
      if (comObject != null) Marshal.ReleaseComObject(comObject);
    }
  }
}
'@
[FlowBreak.Detect]::Serve()
`

// Rewritten on every helper start, so the file always matches this version
// and a deleted file comes back. The BOM makes Windows PowerShell read UTF-8.
function writeHelperScript(): string {
  const file = path.join(app.getPath('userData'), 'meeting-helper.ps1')
  writeFileSync(file, String.fromCharCode(0xfeff) + HELPER_SCRIPT)
  return file
}

type HelperAnswer = { focus: boolean; call: boolean }
// Used when the helper fails (PowerShell blocked, timeout): "not busy", so a
// broken detection never blocks breaks.
const NO_ANSWER: HelperAnswer = { focus: false, call: false }

let helper: ChildProcessWithoutNullStreams | null = null
let pending: ((answer: HelperAnswer) => void) | null = null
let idleTimer: NodeJS.Timeout | undefined

function settle(answer: HelperAnswer): void {
  const resolve = pending
  pending = null
  resolve?.(answer)
}

function startHelper(): ChildProcessWithoutNullStreams {
  const child = spawn(
    'powershell.exe',
    ['-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass', '-File', writeHelperScript()],
    { windowsHide: true },
  )
  createInterface({ input: child.stdout }).on('line', (line) => {
    if (helper !== child) return
    const [focus, call] = line.trim().split(' ')
    settle({ focus: focus === '1', call: call === '1' })
  })
  // A helper stopped by stopHelper has already settled its query.
  const onGone = () => {
    if (helper !== child) return
    helper = null
    settle(NO_ANSWER)
  }
  child.on('exit', onGone)
  child.on('error', onGone)
  // If PowerShell can't start (blocked by policy) or has died, writing a query
  // fails with EPIPE. Unhandled, that would crash the main process; onGone
  // already reports the query as "not busy".
  child.stdin.on('error', () => {})
  return child
}

// Callers run one query at a time (timer.ts guards checks with `checking`).
function queryHelper(): Promise<HelperAnswer> {
  return new Promise((resolve) => {
    if (!helper) helper = startHelper()
    // First query includes PowerShell start-up and Add-Type compilation.
    // A helper that doesn't answer in time is stopped, so no late answer
    // can reach the next query.
    const timer = setTimeout(stopHelper, CHECK_TIMEOUT_MS * 2)
    pending = (answer) => {
      clearTimeout(timer)
      resolve(answer)
    }
    helper.stdin.write('q\n')
    clearTimeout(idleTimer)
    idleTimer = setTimeout(stopHelper, HELPER_IDLE_MS)
  })
}

export function stopHelper(): void {
  clearTimeout(idleTimer)
  idleTimer = undefined
  const child = helper
  helper = null
  child?.kill()
  settle(NO_ANSWER)
}

export async function detectBusy(opts: { calls: boolean; focus: boolean }): Promise<BusyReason | null> {
  if (!meetingDetectionSupported || (!opts.calls && !opts.focus)) return null
  try {
    const answer = await queryHelper()
    if (opts.calls && answer.call) return 'call'
    if (opts.focus && answer.focus) return 'focus'
  } catch (err) {
    console.warn('Meeting detection failed', err)
  }
  return null
}
