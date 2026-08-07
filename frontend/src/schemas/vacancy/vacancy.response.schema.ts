import { z } from "zod";
import { VacancyInListSchema } from "./vacancy.schema";

export const VacanciesResponseSchema = z.object({
  vacancies: z.array(VacancyInListSchema),
  hasMore: z.boolean(),
  nextCursor: z.number().nullable()
})

export const VacanciesResponseWithPageSchema = z.object({
  vacancies: z.array(VacancyInListSchema),
  hasMore: z.boolean(),
  nextPage: z.number().nullable()
})

export type VacanciesResponse = z.infer<typeof VacanciesResponseSchema>
export type VacanciesResponseWithPage = z.infer<typeof VacanciesResponseWithPageSchema>