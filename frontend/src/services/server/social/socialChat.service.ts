import { SocialChatPreviewSchema, SocialChatSchema } from "@/schemas/social/socialChat/socialChat.schema"
import { UnreadCountSchema } from "@/schemas/common/common.schema"
import { getToken } from "../auth/token"
import { z } from "zod";

export const getSocialChatsListService = async () => {
  const url = `${process.env.API_URL}/social-chats/`

  const token = await getToken()

  const req = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      Origin: process.env.NEXT_PUBLIC_DOMAIN as string,
    },
  })

  const json = await req.json()

  const result = z.array(SocialChatPreviewSchema).safeParse(json)
  
  if (!result.success) throw new Error("Invalid response")

  return result.data
}

export const getSocialChatsService = async (publicId: string) => {
  const url = `${process.env.API_URL}/social-chats/${publicId}`

  const token = await getToken()

  const req = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      Origin: process.env.NEXT_PUBLIC_DOMAIN as string,
    },
  })

  const json = await req.json()

  const result = SocialChatSchema.safeParse(json)
  
  if (!result.success) throw new Error("Invalid response")

  return result.data
}


export const getUnreadSocialChatsCountService = async () => {
  const url = `${process.env.API_URL}/social-chats/unread`

  const token = await getToken()

  const req = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      Origin: process.env.NEXT_PUBLIC_DOMAIN as string,
    },
  })

  const json = await req.json()

  const result = UnreadCountSchema.safeParse(json)
  
  if (!result.success) throw new Error("Invalid response")

  return result.data
}