import z from "zod";

export const UserRoleSchema = z.enum([
  'candidate',
  'company',
  'admin'
])

export type UserRole = z.infer<typeof UserRoleSchema>;

export type NonAdminUserRole = Exclude<UserRole, "admin">;