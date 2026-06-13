import z from "zod";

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

export type SimpleStatus = z.infer<typeof SimpleStatusSchema>;

export type ApplicationStatus= z.infer<typeof ApplicationStatusSchema>;