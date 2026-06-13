import z from "zod";
import { RfcStatusSchema } from "../enums/status.schema";

export const CompanySchema = z.object({
    id: z.number().nonnegative(),
    name: z.string(),
    description: z.string(),
    creationDate: z.string(),
    rfc: z.string(),
    proofOfTaxStatus: z.string(),
    user: z.object({
        id: z.number().nonnegative(),
        email: z.string(),
        userName: z.string(),
        profilePhoto: z.string(),
        role: z.literal("company"),
        publicId: z.uuid(),
    }),
    sectorId: z.number().nonnegative(),
    companySizeId: z.number().nonnegative(),
    webSiteUrl: z.string().nullable(),
    rfcStatus: RfcStatusSchema
})

export type Company = z.infer<typeof CompanySchema>;