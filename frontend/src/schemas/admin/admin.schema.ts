import z from "zod";

export const AdminSchema = z.object({
    id: z.number().nonnegative(),
    name: z.string(),
    surname: z.string(),
    employerNumber: z.string(),
    user: z.object({
        id: z.number().nonnegative(),
        email: z.string(),
        userName: z.string(),
        profilePhoto: z.string(),
        role: z.literal("admin"),
        publicId: z.uuid(),
    }),
})

export type Admin = z.infer<typeof AdminSchema>;