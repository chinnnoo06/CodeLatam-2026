import z from "zod";
import { RfcStatusSchema } from "../../enums.schema";
import { CompanyUserSchema } from "../user.schema";

export const CompanySchema = z.object({
    id: z.number().nonnegative(),
    name: z.string(),
    description: z.string(),
    creationDate: z.string(),
    rfc: z.string(),
    proofOfTaxStatus: z.string(),
    user: CompanyUserSchema,
    sectorId: z.number().nonnegative(),
    companySizeId: z.number().nonnegative(),
    webSiteUrl: z.string().nullable(),
    rfcStatus: RfcStatusSchema
})

export type Company = z.infer<typeof CompanySchema>;