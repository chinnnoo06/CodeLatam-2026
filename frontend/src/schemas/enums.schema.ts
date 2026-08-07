import z from "zod";

export const UserRoleSchema = z.enum([
  'candidate',
  'company',
  'admin'
])

export const RfcStatusSchema = z.enum([
  'pending',
  'verified',
  'rejected'
])

export const SimpleStatusSchema = z.enum([
  'active',
  'inactive'
])

export const ApplicationStatusSchema = z.enum([
  'applied',
  'reviewing',
  'accepted',
  'rejected'
])

export const TimeToCompleteStudiesSchema = z.enum([
  '6 MESES',
  '1 AÑO',
  '2 AÑOS',
  'MAS DE 2 AÑOS',
  'GRADUADO'
])

export const NotificationTypeSchema = z.enum([
  'new_publication',
  'new_vacancy',
  'publication_comment',
  'comment_reply',
  'publication_reaction',
  'comment_reaction',
  'new_social_message',
  'new_application_message',
  'new_application',
  'application_status_changed',
  'new_follow'
])

export type UserRole = z.infer<typeof UserRoleSchema>;

export type NonAdminUserRole = Exclude<UserRole, "admin">;

export type SimpleStatus = z.infer<typeof SimpleStatusSchema>;

export type ApplicationStatus = z.infer<typeof ApplicationStatusSchema>;
