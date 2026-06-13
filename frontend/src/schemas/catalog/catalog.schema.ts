import z from "zod";

export const SexSchema = z.object({
  id: z.number(),
  name: z.string(),
})

export const StateSchema = z.object({
  id: z.number(),
  name: z.string(),
})

export const WorkingMethodSchema = z.object({
  id: z.number(),
  name: z.string(),
})

export const WorkdayTypeSchema = z.object({
  id: z.number(),
  name: z.string(),
})

export const UniversitySchema = z.object({
  id: z.number(),
  name: z.string(),
})

export const TechnologySchema = z.object({
  id: z.number(),
  name: z.string(),
  category: z.string()
})

export const SectorSchema = z.object({
  id: z.number(),
  name: z.string(),
})

export const CompanySizeSchema = z.object({
  id: z.number(),
  name: z.string(),
  quantity: z.string()
})

export type Technology = z.infer<typeof TechnologySchema>;