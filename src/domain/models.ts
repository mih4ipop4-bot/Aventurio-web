import { z } from 'zod'

export const ChildProfileSchema = z.object({
  id: z.string().min(1).max(128),
  name: z.string().trim().min(1).max(40),
  age: z.number().int().min(3).max(12),
  avatar: z.string().max(16).default('🌟'),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime()
})
export type ChildProfile = z.infer<typeof ChildProfileSchema>

export const ActivityProgressSchema = z.object({
  id: z.string().min(1).max(289),
  profileId: z.string().min(1).max(128),
  activityId: z.string().min(1).max(160),
  completed: z.boolean().default(false),
  score: z.number().min(0).max(100).default(0),
  updatedAt: z.string().datetime()
})
export type ActivityProgress = z.infer<typeof ActivityProgressSchema>

export const AppSettingsSchema = z.object({
  language: z.enum(['ro', 'en']).default('ro'),
  soundEnabled: z.boolean().default(true),
  voiceEnabled: z.boolean().default(true),
  reducedMotion: z.boolean().default(false),
  dailyLimitMinutes: z.number().int().min(0).max(240).default(60),
  schoolDayLimitMinutes: z.number().int().min(0).max(240).optional(),
  weekendLimitMinutes: z.number().int().min(0).max(240).optional(),
  parentPinSalt: z.string().optional(),
  parentPinHash: z.string().optional()
})
export type AppSettings = z.infer<typeof AppSettingsSchema>
