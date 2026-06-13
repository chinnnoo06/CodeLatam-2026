import z from "zod";
import { PublicationParentCommentSchema, PublicationReplyCommentSchema } from "./comment.schema";

export const PublicationParentCommentsResponseSchema = z.object({
  myComments: z.array(PublicationParentCommentSchema),
  comments: z.array(PublicationParentCommentSchema),
  hasMore: z.boolean(),
  nextCursor: z.object({
    id: z.number(),
    relevanceScore: z.number()
  }).nullable()
})

export const PublicationReplyCommentsResponseSchema = z.object({
  comments: z.array(PublicationReplyCommentSchema),
  hasMore: z.boolean(),
  nextCursor: z.number().nullable()
})

export type PublicationParentCommentsResponse = z.infer<typeof PublicationParentCommentsResponseSchema>;

export type PublicationReplyCommentsResponse = z.infer<typeof PublicationReplyCommentsResponseSchema>;