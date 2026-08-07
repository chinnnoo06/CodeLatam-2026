import z from "zod";
import { UserSchema } from "../../user/user.schema";

export const FollowStatusSchema = z.object({
  isFollowing: z.boolean(),
  isFollowedBy: z.boolean()
})

const BaseFollowSchema = z.object({
  id: z.number().nonnegative(),
  followerId: z.number().nonnegative(),
  followedId: z.number().nonnegative(),
})

export const FollowerSchema = BaseFollowSchema.extend({
  follower: UserSchema.extend({ followStatus: FollowStatusSchema }),
})

export const FollowedSchema = BaseFollowSchema.extend({
  followed: UserSchema.extend({ followStatus: FollowStatusSchema }),
})

export type FollowStatus = z.infer<typeof FollowStatusSchema>;

export type Follower = z.infer<typeof FollowerSchema>;

export type Followed = z.infer<typeof FollowedSchema>;