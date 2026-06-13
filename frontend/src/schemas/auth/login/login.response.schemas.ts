import z from "zod";

export const SuccessLoginResponseSchema = z.object({
  role: z.string(),
  token: z.string()
})