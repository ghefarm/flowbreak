import { app } from 'electron'
import { store } from './store'

// 'toggle'   – we register/unregister the login item ourselves (NSIS build, macOS).
// 'system'   – Microsoft Store (MSIX) build: setLoginItemSettings doesn't work inside
//              the package. The StartupTask declared in the package manifest
//              (appx.addAutoLaunchExtension) starts FlowBreak instead, and the user
//              turns it off in Windows Settings → Apps → Startup.
// 'unsupported' – Linux AppImage: Electron has no login-item API there.
export type AutostartMode = 'toggle' | 'system' | 'unsupported'

// Registry value name under HKCU\...\Run. The NSIS uninstaller removes the same
// value (build/installer.nsh), so keep both in sync.
const LOGIN_ITEM_NAME = 'FlowBreak'

export function autostartMode(): AutostartMode {
  if (process.windowsStore) return 'system'
  if (process.platform === 'win32' || process.platform === 'darwin') return 'toggle'
  return 'unsupported'
}

// Applies the setting now (keeps the login item's path current after updates)
// and again whenever launchAtLogin changes, whoever writes it.
export function initAutostart(): void {
  if (canApply()) {
    // If the user disabled FlowBreak in Task Manager / Windows Settings → Startup,
    // adopt that as the setting. Otherwise applyAutostart() would silently re-enable
    // it on every start (setLoginItemSettings' `enabled` defaults to true).
    const item = app.getLoginItemSettings().launchItems?.find((i) => i.name === LOGIN_ITEM_NAME)
    if (item && !item.enabled) store.set('launchAtLogin', false)
  }
  applyAutostart()
  store.onDidChange('launchAtLogin', applyAutostart)
}

// In dev this would register electron.exe itself as a login item.
function canApply(): boolean {
  return autostartMode() === 'toggle' && app.isPackaged
}

function applyAutostart(): void {
  if (!canApply()) return
  app.setLoginItemSettings({ openAtLogin: store.get('launchAtLogin'), name: LOGIN_ITEM_NAME })
}
