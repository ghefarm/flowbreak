// Limits shared by the main process (electron/store.ts) and the settings window.

// Idle thresholds under this are ignored and the default applies.
export const MIN_IDLE_THRESHOLD_MINUTES = 5
export const DEFAULT_IDLE_THRESHOLD_MINUTES = 10

export function isValidIdleThreshold(minutes: number): boolean {
  return Number.isFinite(minutes) && minutes >= MIN_IDLE_THRESHOLD_MINUTES
}
