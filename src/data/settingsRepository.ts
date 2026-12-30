import { AppSettingsSchema, type AppSettings } from '../domain/models'
import { db } from './db'

const DEFAULT_SETTINGS: AppSettings = { language: 'ro', soundEnabled: true, voiceEnabled: true, reducedMotion: false, dailyLimitMinutes: 60 }

export const settingsRepository = {
  async get(): Promise<AppSettings> {
    const saved = await db.settings.get('app')
    return saved ? AppSettingsSchema.parse(saved) : DEFAULT_SETTINGS
  },
  async save(settings: AppSettings): Promise<void> {
    const validated = AppSettingsSchema.parse(settings)
    await db.settings.put({ id: 'app', ...validated })
  }
}
