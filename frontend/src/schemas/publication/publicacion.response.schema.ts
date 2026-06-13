import z from "zod";
import { PublicationInListSchema, PublicationReactionSchema } from "./publication.schema";

export const PublicationsListResponseSchema = z.object({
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

export type PublicationsListResponse = z.infer<typeof PublicationsListResponseSchema>;

export type PublicationReactionsResponse = z.infer<typeof PublicationReactionsResponseSchema>;
