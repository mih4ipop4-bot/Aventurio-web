import { ChildProfileSchema, type ChildProfile } from '../domain/models'
import { db } from './db'

export const profileRepository = {
  async list(): Promise<ChildProfile[]> {
    return db.profiles.orderBy('updatedAt').reverse().toArray()
  },
  async save(input: ChildProfile): Promise<void> {
    const profile = ChildProfileSchema.parse(input)
    await db.profiles.put(profile)
  },
  async remove(id: string): Promise<void> {
    await db.transaction('rw', db.profiles, db.progress, async () => {
      await db.profiles.delete(id)
      await db.progress.where('profileId').equals(id).delete()
    })
  }
}
