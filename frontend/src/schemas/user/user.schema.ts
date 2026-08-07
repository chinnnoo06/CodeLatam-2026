import z from "zod";
import { UserRole } from "../enums.schema";

export const UserSchema = z.object({
    id: z.number().nonnegative(),
    publicId: z.uuid(),
    userName: z.string(),
    profilePhoto: z.string(),
    name: z.string(),
    role: z.union([z.literal("candidate"), z.literal("company")]),
});

// Variantes con rol fijo
export const CandidateUserSchema = UserSchema.omit({ name: true }).extend({
    email: z.string(),
    role: z.literal("candidate"),
});

export const CompanyUserSchema = UserSchema.omit({ name: true }).extend({
    email: z.string(),
    role: z.literal("company"),
});

export type User = z.infer<typeof UserSchema>;

export type CandidateUser = z.infer<typeof CandidateUserSchema>;

export type CompanyUser = z.infer<typeof CompanyUserSchema>;

export type AuthUser = {
  id: number
  publicId: string
  role: UserRole
}

export type UserAvatar = {
    profilePhoto: string
    role: UserRole
}