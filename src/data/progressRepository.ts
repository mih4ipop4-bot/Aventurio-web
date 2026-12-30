import { ActivityProgressSchema, type ActivityProgress } from '../domain/models'
import { db } from './db'

export const progressRepository = {
  async listForProfile(profileId: string): Promise<ActivityProgress[]> {
    return db.progress.where('profileId').equals(profileId).sortBy('updatedAt').then((items) => items.reverse())
  },
  async removeCompletion(profileId: string, activityId: string): Promise<void> {\n    await db.progress.delete(`${profileId}:${activityId}`)\n  },\n  async recordCompletion(profileId: string, activityId: string, score = 100): Promise<void> {
    const progress: ActivityProgress = ActivityProgressSchema.parse({
      id: `${profileId}:${activityId}`,
      profileId,
      activityId,
      completed: true,
      score,
      updatedAt: new Date().toISOString()
    })
    await db.progress.put(progress)
  }
}
