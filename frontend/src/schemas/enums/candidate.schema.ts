import z from "zod";

export const TimeToCompleteStudiesSchema = z.enum([
  '6 MESES',
  '1 AÑO',
  '2 AÑOS',
  'MAS DE 2 AÑOS',
  'GRADUADO'
])