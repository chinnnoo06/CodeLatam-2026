import z from "zod";
import { FollowedSchema, FollowerSchema } from "./follow.schema";

export const FollowersResponseSchema = z.object({
  myFollow: FollowerSchema.nullable(),
  followers: z.array(FollowerSchema),
  hasMore: z.boolean(),
  nextCursor: z.number().nullable()
})

export const FollowingResponseSchema = z.object({
  myFollow: FollowedSchema.nullable(),
  following: z.array(FollowedSchema),
  hasMore: z.boolean(),
  nextCursor: z.number().nullable()
})


export type FollowersResponse = z.infer<typeof FollowersResponseSchema>

export type FollowingResponse = z.infer<typeof FollowingResponseSchema>