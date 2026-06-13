import { z } from "zod";
import { VacancyInListSchema } from "./vacancy.schema";

export const VacanciesListResponseSchema = z.object({
  vacancies: z.array(VacancyInListSchema),
  hasMore: z.boolean(),
  nextCursor: z.number().nullable()
})

export type VacanciesListResponse = z.infer<typeof VacanciesListResponseSchema>;