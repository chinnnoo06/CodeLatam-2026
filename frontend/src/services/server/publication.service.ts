import { getToken } from "@/services/server/auth/token"
import { PublicationSchema } from "@/schemas/publication/publication.schema"

export const getPublicationService = async (publicId: string) => {
  const url = `${process.env.API_URL}/publications/${publicId}`

  const token = await getToken()

  const req = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      Origin: process.env.NEXT_PUBLIC_DOMAIN as string,
    },
  })

  const json = await req.json()

  const result = PublicationSchema.safeParse(json)
  
  if (!result.success) throw new Error("Invalid response")

  return result.data
}