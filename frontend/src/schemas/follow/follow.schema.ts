import z from "zod";

export const FollowStatusSchema = z.object({
  isFollowing: z.boolean(),
  isFollowedBy: z.boolean()
})

export const TargetUserFollowAction = z.object({
  id: z.number().nonnegative(),
  publicId: z.uuid(),
  userName: z.string(),
  name: z.string(),
  profilePhoto: z.string(),
  role: z.union([z.literal("candidate"), z.literal("company")]),
  followStatus: FollowStatusSchema
})

const BaseFollowSchema = z.object({
  id: z.number().nonnegative(),
  followerId: z.number().nonnegative(),
  followedId: z.number().nonnegative(),
})

export const FollowerSchema = BaseFollowSchema.extend({
  follower: TargetUserFollowAction
})

export const FollowedSchema = BaseFollowSchema.extend({
  followed: TargetUserFollowAction
})

export type FollowStatus = z.infer<typeof FollowStatusSchema>;

export type Follower = z.infer<typeof FollowerSchema>;

export type Followed = z.infer<typeof FollowedSchema>;