import { z } from "zod";
import { VacancyApplicationSchema } from "./application.schema";

export const VacancyApplicationsResponseSchema = z.object({
  applications: z.array(VacancyApplicationSchema),
  hasMore: z.boolean(),
  nextCursor: z.number().nullable()
})

export type VacancyApplicationsResponse = z.infer<typeof VacancyApplicationsResponseSchema>