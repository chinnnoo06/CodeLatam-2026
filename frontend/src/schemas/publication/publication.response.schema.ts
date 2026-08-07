import z from "zod";
import { PublicationInListSchema, PublicationReactionSchema, PublicationSchema } from "./publication.schema";

export const PublicationsResponseSchema = z.object({
  publications: z.array(PublicationInListSchema),
  hasMore: z.boolean(),
  nextCursor: z.number().nullable()
})

export const PublicationReactionsResponseSchema = z.object({
  myReaction: PublicationReactionSchema.nullable(),
  reactions: z.array(PublicationReactionSchema),
  hasMore: z.boolean(),
  nextCursor: z.number().nullable()
})

export const PublicationsFeedResponseSchema = z.object({
  following: z.object({
    publications: z.array(PublicationSchema),
    hasMore: z.boolean(),
    nextCursor: z.object({
      id: z.number(),
      bucket: z.number()
    }).nullable()
  }),
  notFollowing: z.object({
    publications: z.array(PublicationSchema),
    hasMore: z.boolean(),
    nextCursor: z.object({
      id: z.number(),
      bucket: z.number()
    }).nullable()
  })
})

export type PublicationsResponse = z.infer<typeof PublicationsResponseSchema>;

export type PublicationReactionsResponse = z.infer<typeof PublicationReactionsResponseSchema>;

export type PublicationsFeedResponse = z.infer<typeof PublicationsFeedResponseSchema>;