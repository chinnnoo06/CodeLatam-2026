import z from "zod";
import { CompanySizeSchema, SectorSchema, SexSchema, StateSchema, UniversitySchema, WorkdayTypeSchema, WorkingMethodSchema } from "./catalog.schema";

export const CatalogCandidateFormResponseSchema = z.object({
  sexes: z.array(SexSchema),
  states: z.array(StateSchema),
  workingMethods: z.array(WorkingMethodSchema),
  workdayTypes: z.array(WorkdayTypeSchema),
  universities: z.array(UniversitySchema)
})

export const CatalogCompanyFormResponseSchema = z.object({
  sectors: z.array(SectorSchema),
  companySizes: z.array(CompanySizeSchema)
})

export const CatalogVacancyFormResponseSchema = z.object({
  states: z.array(StateSchema),
  workingMethods: z.array(WorkingMethodSchema),
  workdayTypes: z.array(WorkdayTypeSchema)
})

export type CatalogCandidateFormResponse = z.infer<typeof CatalogCandidateFormResponseSchema>;

export type CatalogCompanyFormResponse = z.infer<typeof CatalogCompanyFormResponseSchema>;

export type CatalogVacancyFormResponse = z.infer<typeof CatalogVacancyFormResponseSchema>;