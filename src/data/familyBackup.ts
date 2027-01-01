import {z} from 'zod'
import {ActivityProgressSchema,AppSettingsSchema,ChildProfileSchema,type AppSettings} from '../domain/models'
import {db} from './db'
import {settingsRepository} from './settingsRepository'

const BackupSettingsSchema=AppSettingsSchema.omit({parentPinHash:true,parentPinSalt:true})
const FamilyBackupSchema=z.object({
 format:z.literal('aventurio-family-backup'),
 version:z.literal(1),
 exportedAt:z.string().datetime(),
 profiles:z.array(ChildProfileSchema).max(100),
 progress:z.array(ActivityProgressSchema).max(10000),
 settings:BackupSettingsSchema
}).superRefine((backup,context)=>{
 const profileIds=new Set<string>()
 backup.profiles.forEach((profile,index)=>{
  if(profileIds.has(profile.id))context.addIssue({code:z.ZodIssueCode.custom,path:['profiles',index,'id'],message:'Duplicate profile id'})
  profileIds.add(profile.id)
 })
 const progressIds=new Set<string>()
 backup.progress.forEach((item,index)=>{
  if(progressIds.has(item.id))context.addIssue({code:z.ZodIssueCode.custom,path:['progress',index,'id'],message:'Duplicate progress id'})
  progressIds.add(item.id)
  if(!profileIds.has(item.profileId))context.addIssue({code:z.ZodIssueCode.custom,path:['progress',index,'profileId'],message:'Progress refers to a missing profile'})
  if(item.id!==`${item.profileId}:${item.activityId}`)context.addIssue({code:z.ZodIssueCode.custom,path:['progress',index,'id'],message:'Progress id does not match its profile and activity'})
 })
})
export type FamilyBackup=z.infer<typeof FamilyBackupSchema>
export function parseFamilyBackup(value:unknown):FamilyBackup{return FamilyBackupSchema.parse(value)}
export async function createFamilyBackup():Promise<FamilyBackup>{
 const [profiles,progress,settings]=await Promise.all([db.profiles.toArray(),db.progress.toArray(),settingsRepository.get()])
 const safeSettings={language:settings.language,soundEnabled:settings.soundEnabled,voiceEnabled:settings.voiceEnabled,reducedMotion:settings.reducedMotion,dailyLimitMinutes:settings.dailyLimitMinutes,schoolDayLimitMinutes:settings.schoolDayLimitMinutes,weekendLimitMinutes:settings.weekendLimitMinutes}
 return parseFamilyBackup({format:'aventurio-family-backup',version:1,exportedAt:new Date().toISOString(),profiles,progress,settings:safeSettings})
}
export async function restoreFamilyBackup(value:unknown):Promise<{profileCount:number;activityCount:number}>{
 const backup=parseFamilyBackup(value)
 const currentSettings=await settingsRepository.get()
 const restoredSettings:AppSettings={...backup.settings,parentPinHash:currentSettings.parentPinHash,parentPinSalt:currentSettings.parentPinSalt}
 await db.transaction('rw',db.profiles,db.progress,db.settings,async()=>{
  await db.profiles.clear()
  await db.progress.clear()
  if(backup.profiles.length)await db.profiles.bulkAdd(backup.profiles)
  if(backup.progress.length)await db.progress.bulkAdd(backup.progress)
  await db.settings.put({id:'app',...restoredSettings})
 })
 return {profileCount:backup.profiles.length,activityCount:backup.progress.length}
}
