import Store from 'electron-store'
import type { LocaleSetting } from '../src/shared/i18n'
import { DEFAULT_IDLE_THRESHOLD_MINUTES, MIN_IDLE_THRESHOLD_MINUTES, isValidIdleThreshold } from '../src/shared/settings'

export type Settings = {
  intervalMinutes: number
  breakDurationSeconds: number
  idleThresholdMinutes: number
  graceSeconds: number
  snoozeMinutes: number
  customVideoUrl: string
  locale: LocaleSetting
  launchAtLogin: boolean
  detectCalls: boolean
  detectFocus: boolean
}

const defaults: Settings = {
  intervalMinutes: 60,
  breakDurationSeconds: 60,
  idleThresholdMinutes: DEFAULT_IDLE_THRESHOLD_MINUTES,
  graceSeconds: 5,
  snoozeMinutes: 5,
  customVideoUrl: '',
  locale: 'auto',
  launchAtLogin: true,
  detectCalls: true,
  detectFocus: true,
}

export const store = new Store<Settings>({ defaults })

// The settings field accepts any typed number. Values under the minimum are
// ignored here and the default applies; the settings window flags them.
export function idleThresholdMinutes(): number {
  const v = store.get('idleThresholdMinutes')
  return isValidIdleThreshold(v) ? v : DEFAULT_IDLE_THRESHOLD_MINUTES
}

// Migrate legacy idleThresholdSeconds → idleThresholdMinutes.
{
  const raw = store.store as Record<string, unknown>
  if (typeof raw.idleThresholdSeconds === 'number') {
    const minutes = Math.max(MIN_IDLE_THRESHOLD_MINUTES, Math.round(raw.idleThresholdSeconds / 60))
    store.set('idleThresholdMinutes', minutes)
    ;(store as unknown as { delete: (k: string) => void }).delete('idleThresholdSeconds')
  }
}

export function getSettings(): Settings {
  return {
    intervalMinutes: store.get('intervalMinutes'),
    breakDurationSeconds: store.get('breakDurationSeconds'),
    idleThresholdMinutes: store.get('idleThresholdMinutes'),
    graceSeconds: store.get('graceSeconds'),
    snoozeMinutes: store.get('snoozeMinutes'),
    customVideoUrl: store.get('customVideoUrl'),
    locale: store.get('locale'),
    launchAtLogin: store.get('launchAtLogin'),
    detectCalls: store.get('detectCalls'),
    detectFocus: store.get('detectFocus'),
  }
}

export function updateSettings(patch: Partial<Settings>): Settings {
  for (const [k, v] of Object.entries(patch) as [keyof Settings, Settings[keyof Settings]][]) {
    if (v !== undefined) store.set(k, v as never)
  }
  return getSettings()
}
