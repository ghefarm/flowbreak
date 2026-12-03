import { EventEmitter } from 'node:events'
import { powerMonitor } from 'electron'
import { idleThresholdMinutes, store } from './store'
import { detectBusy, type BusyReason } from './meeting'

// Why a due break is being held back:
//   call    = microphone or camera in use (Teams, Zoom, Meet, ...)
//   focus   = presentation mode or a full-screen app
//   meeting = manual meeting mode from the tray or a reminder window
export type HoldReason = BusyReason | 'meeting'

export type TimerState = {
  remainingMs: number
  intervalMs: number
  preBreakRemainingMs: number
  preBreakDurationMs: number
  breakRemainingMs: number
  breakDurationMs: number
  paused: boolean
  onPreBreak: boolean
  onBreak: boolean
  idleSec: number
  held: HoldReason | null
  meetingModeUntil: number
}

type TimerEvents = {
  tick: (state: TimerState) => void
  'pre-break-start': () => void
  'break-start': () => void
  'break-end': () => void
  'break-snoozed': () => void
}

class TypedEmitter extends EventEmitter {
  declare on: <K extends keyof TimerEvents>(event: K, listener: TimerEvents[K]) => this
  declare emit: <K extends keyof TimerEvents>(event: K, ...args: Parameters<TimerEvents[K]>) => boolean
}

export const timerEvents = new TypedEmitter()

const TICK_MS = 1000
// A gap between ticks longer than this means the system was asleep,
// hibernated, or the process was frozen. Treat it as an effective break.
const LONG_ABSENCE_MS = 60_000
// While a due break is held, check again this often.
const HOLD_RECHECK_MS = 60_000
// Once the meeting is over, wait this long before the reminder appears.
const AFTER_MEETING_BUFFER_MS = 2 * 60_000
const MEETING_MODE_MS = 60 * 60_000
// Some apps keep the microphone open all day (NVIDIA Broadcast, Voicemeeter,
// a Discord voice channel). Automatic detection never holds a break longer.
const MAX_AUTO_HOLD_MS = 2 * 60 * 60_000

// remainingMs is the one clock: time to the next break, or, while a break is
// held, time to the next check. `held` only says why the break is waiting.
let remainingMs = 0
let preBreakRemainingMs = 0
let breakRemainingMs = 0
let paused = false
let onPreBreak = false
let onBreak = false
let tickHandle: NodeJS.Timeout | null = null
let lastTickAt: number | null = null
let held: HoldReason | null = null
let meetingModeUntil = 0
// When automatic detection (call or focus) started holding the current break.
let autoHoldSince = 0
// The countdown is the short buffer after a meeting ended.
let afterMeeting = false
let checking = false
// Bumped by every state change, so a check that finishes after one is dropped.
let transitions = 0

function intervalMs(): number { return store.get('intervalMinutes') * 60 * 1000 }
function breakDurationMs(): number { return store.get('breakDurationSeconds') * 1000 }
function preBreakDurationMs(): number { return store.get('graceSeconds') * 1000 }
function snoozeMs(): number { return store.get('snoozeMinutes') * 60 * 1000 }
function meetingModeActive(): boolean { return meetingModeUntil > Date.now() }

export function getState(): TimerState {
  return {
    remainingMs,
    intervalMs: intervalMs(),
    preBreakRemainingMs,
    preBreakDurationMs: preBreakDurationMs(),
    breakRemainingMs,
    breakDurationMs: breakDurationMs(),
    paused,
    onPreBreak,
    onBreak,
    idleSec: powerMonitor.getSystemIdleTime(),
    held,
    meetingModeUntil: meetingModeActive() ? meetingModeUntil : 0,
  }
}

export function initTimer(): void {
  remainingMs = intervalMs()
  preBreakRemainingMs = 0
  breakRemainingMs = 0
  lastTickAt = Date.now()
  if (tickHandle) clearInterval(tickHandle)
  tickHandle = setInterval(tick, TICK_MS)
}

function tick(): void {
  const now = Date.now()
  const elapsed = lastTickAt !== null ? now - lastTickAt : TICK_MS
  lastTickAt = now

  if (elapsed > LONG_ABSENCE_MS) {
    reset()
    return
  }

  if (onPreBreak) {
    preBreakRemainingMs -= elapsed
    if (preBreakRemainingMs <= 0) {
      startBreak()
      return
    }
    timerEvents.emit('tick', getState())
    return
  }

  if (onBreak) {
    breakRemainingMs -= elapsed
    if (breakRemainingMs <= 0) {
      endBreak()
      return
    }
    timerEvents.emit('tick', getState())
    return
  }

  if (paused) return

  const idleSec = powerMonitor.getSystemIdleTime()
  const thresholdSec = idleThresholdMinutes() * 60
  if (idleSec >= thresholdSec) {
    timerEvents.emit('tick', getState())
    return
  }

  remainingMs -= elapsed
  if (remainingMs <= 0) {
    remainingMs = 0
    void checkBeforeBreak()
  }
  timerEvents.emit('tick', getState())
}

async function currentHoldReason(): Promise<HoldReason | null> {
  if (meetingModeActive()) return 'meeting'
  return detectBusy({
    calls: store.get('detectCalls'),
    focus: store.get('detectFocus'),
  })
}

// The break is due. Show it, or hold it while the user is in a meeting.
async function checkBeforeBreak(): Promise<void> {
  if (checking) return
  checking = true
  const startedAt = transitions
  const reason = await currentHoldReason()
  checking = false
  if (startedAt !== transitions) return

  const now = Date.now()
  if (reason === 'call' || reason === 'focus') autoHoldSince ||= now
  else autoHoldSince = 0
  // After MAX_AUTO_HOLD_MS the reminder shows anyway; it offers "In a meeting".
  const overdue = autoHoldSince > 0 && now - autoHoldSince >= MAX_AUTO_HOLD_MS

  if (overdue || (!reason && !held)) {
    // Away since the meeting ended for at least a break's length: most people
    // get up after a meeting, so that was the break. Start the next interval.
    if (!overdue && afterMeeting && powerMonitor.getSystemIdleTime() * 1000 >= breakDurationMs()) {
      reset()
      return
    }
    held = null
    afterMeeting = false
    startPreBreak()
    return
  }
  held = reason
  // No reason here means the meeting just ended.
  afterMeeting = !reason
  remainingMs = reason ? HOLD_RECHECK_MS : AFTER_MEETING_BUFFER_MS
  timerEvents.emit('tick', getState())
}

function startPreBreak(): void {
  const dur = preBreakDurationMs()
  if (dur <= 0) {
    startBreak()
    return
  }
  transitions++
  onPreBreak = true
  preBreakRemainingMs = dur
  timerEvents.emit('pre-break-start')
  timerEvents.emit('tick', getState())
}

function clearHold(): void {
  held = null
  autoHoldSince = 0
  afterMeeting = false
}

function startBreak(): void {
  transitions++
  clearHold()
  onPreBreak = false
  onBreak = true
  preBreakRemainingMs = 0
  breakRemainingMs = breakDurationMs()
  timerEvents.emit('break-start')
  timerEvents.emit('tick', getState())
}

// Closes the pre-break toast or the break window, if one is open, and restarts
// the countdown.
function cancelReminder(nextRemainingMs: number): void {
  transitions++
  const wasOnBreak = onBreak
  const wasOnPreBreak = onPreBreak
  onPreBreak = false
  onBreak = false
  preBreakRemainingMs = 0
  breakRemainingMs = 0
  remainingMs = nextRemainingMs
  if (wasOnBreak) timerEvents.emit('break-end')
  else if (wasOnPreBreak) timerEvents.emit('break-snoozed')
  timerEvents.emit('tick', getState())
}

function endBreak(): void {
  cancelReminder(intervalMs())
}

export function pause(): void {
  if (onPreBreak || onBreak) return
  transitions++
  paused = true
  timerEvents.emit('tick', getState())
}

export function resume(): void {
  transitions++
  paused = false
  timerEvents.emit('tick', getState())
}

export function reset(): void {
  clearHold()
  cancelReminder(intervalMs())
}

export function takeBreakNow(): void {
  // User explicitly asked for a break — skip the grace period.
  if (!onBreak) startBreak()
}

export function startBreakImmediately(): void {
  // Called from the pre-break toast's "Start now" button.
  if (onPreBreak) startBreak()
}

export function snooze(): void {
  if (onPreBreak) cancelReminder(snoozeMs())
}

export function endBreakNow(): void {
  if (onBreak) endBreak()
}

// Manual meeting mode: no reminders for an hour. The countdown keeps running;
// a break that falls due meanwhile is held and shown shortly after the hour.
// Called again while active, it restarts the hour.
export function startMeetingMode(): void {
  transitions++
  meetingModeUntil = Date.now() + MEETING_MODE_MS
  paused = false
  // A due or held break is re-checked on the next tick and held for the meeting.
  if (onPreBreak || onBreak) cancelReminder(0)
  else if (held) remainingMs = 0
  timerEvents.emit('tick', getState())
}

export function endMeetingMode(): void {
  transitions++
  meetingModeUntil = 0
  if (held === 'meeting') remainingMs = 0
  timerEvents.emit('tick', getState())
}

export function onSettingsChanged(): void {
  // Don't touch remainingMs — it may have been deliberately set by snooze.
  // Interval changes take effect on the next cycle; use "Reset timer" to apply immediately.
  timerEvents.emit('tick', getState())
}

export function formatRemaining(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000))
  const m = Math.floor(total / 60).toString().padStart(2, '0')
  const s = (total % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}
