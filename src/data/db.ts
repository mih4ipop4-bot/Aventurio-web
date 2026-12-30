import Dexie, { type EntityTable } from 'dexie'
import type { ActivityProgress, AppSettings, ChildProfile } from '../domain/models'

class AventurioDatabase extends Dexie {
  profiles!: EntityTable<ChildProfile, 'id'>
  progress!: EntityTable<ActivityProgress, 'id'>
  settings!: EntityTable<AppSettings & { id: 'app' }, 'id'>

  constructor() {
    super('aventurio-local')
    this.version(1).stores({
      profiles: 'id, name, age, updatedAt',
      progress: 'id, profileId, activityId, completed, updatedAt',
      settings: 'id'
    })
  }
}

export const db = new AventurioDatabase()
