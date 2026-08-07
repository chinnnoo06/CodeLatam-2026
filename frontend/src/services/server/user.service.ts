import { ProfileResponseSchema } from "@/schemas/profile/profile.response.schema"
import { getToken } from "./auth/token"

export const getProfileInfoService = async (publicId: string) => {
  const url = `${process.env.API_URL}/users/profile/${publicId}`

  const token = await getToken()

  const req = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      Origin: process.env.NEXT_PUBLIC_DOMAIN as string,
    },
  })

  const json = await req.json()

  const result = ProfileResponseSchema.safeParse(json)
  
  if (!result.success) throw new Error("Invalid response")

  return result.data
}