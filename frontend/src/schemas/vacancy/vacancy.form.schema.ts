import { z } from "zod";

export const Step1VacancyFormchema = z.object({
    title: z.string().min(1, "Campo obligatorio").max(100, "Máximo 100 caracteres"),
    description: z.string().trim().min(1, "Campo obligatorio").max(2000, "Máximo 2000 caracteres"),
    workingMethodId: z.coerce.number().positive("Campo obligatorio"),
    workdayTypeId: z.coerce.number().positive("Campo obligatorio"),
    stateId: z.coerce.number().positive("Campo obligatorio"),
    address: z.string().min(1, "Campo obligatorio").max(150, "Máximo 150 caracteres"),
    limitDate: z.string()
        .min(1, "Campo obligatorio")
        .refine((date) => {
            if (!date) return true
            const inputDate = new Date(date)
            const today = new Date()

            today.setHours(0, 0, 0, 0)

            return inputDate >= today
        }, {
            message: "La fecha no puede ser menor a la actual"
        })
})

export const Step2VacancyFormchema = z.object({
    technologiesRequired: z
        .array(
            z.number().int().positive("Todos los IDs deben ser válidos")
        )
        .min(1, "Debes agregar al menos una tecnología"),
});

export const DraftVacancySchema = Step1VacancyFormchema
    .merge(Step2VacancyFormchema)

export const UpdateVacancyLimitDateSchema = Step1VacancyFormchema.pick({
    limitDate: true
})

export const Step1SearchVacanciesFiltersFormchema = z.object({
    workingMethodId: z.union([z.literal(""), z.coerce.number().int().positive()]).optional().transform(v => (v === "" ? undefined : v)),
    workdayTypeId: z.union([z.literal(""), z.coerce.number().int().positive()]).optional().transform(v => (v === "" ? undefined : v)),
    stateId: z.union([z.literal(""), z.coerce.number().int().positive()]).optional().transform(v => (v === "" ? undefined : v))
})

export const Step2SearchVacanciesFiltersFormchema = z.object({
    technologiesRequired: z.array(z.number().int().positive("Todos los IDs deben ser válidos")).optional().transform(v => v ?? undefined)
});

export const SearchVacanciesFiltersFormSchema = Step1SearchVacanciesFiltersFormchema
    .merge(Step2SearchVacanciesFiltersFormchema)

export type DraftVacancy = z.infer<typeof DraftVacancySchema>

export type UpdateVacancyLimitDate = z.infer<typeof UpdateVacancyLimitDateSchema>

export type SearchVacanciesFiltersForm = z.infer<typeof SearchVacanciesFiltersFormSchema>