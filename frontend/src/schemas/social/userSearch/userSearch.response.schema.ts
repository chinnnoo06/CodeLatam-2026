import { z } from "zod"
import { ResultUserSchema } from "./userSearch.schema"

export const SearchUsersResponseSchema = z.object({
  users: z.array(ResultUserSchema),
  hasMore: z.boolean(),
  nextCursor: z.number().nullable()
})

export type SearchUsersResponse = z.infer<typeof SearchUsersResponseSchema>