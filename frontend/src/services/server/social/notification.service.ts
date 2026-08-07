import "server-only"
import { getToken } from "../auth/token"
import { CandidateNotificationPreference, CandidateNotificationPreferenceSchema, CompanyNotificationPreference, CompanyNotificationPreferenceSchema } from "@/schemas/social/notification/notification.schema"
import { UnreadCountSchema } from "@/schemas/common/common.schema"
import { NonAdminUserRole } from "@/schemas/enums.schema"

const schemaByRole = {
    candidate: CandidateNotificationPreferenceSchema,
    company: CompanyNotificationPreferenceSchema
} as const

const _getNotificationPreferences = async (role: NonAdminUserRole) => {
    const url = `${process.env.API_URL}/notifications/preferences`

    const token = await getToken()

    const req = await fetch(url, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`,
            Origin: process.env.NEXT_PUBLIC_DOMAIN as string
        },
        cache: "no-store"
    })

    if (!req.ok) {
        throw new Error("Request Failed")
    }

    const json = await req.json()

    const result = schemaByRole[role].safeParse(json)

    if (!result.success) {
        throw new Error("Invalid response")
    }

    return result.data
}

export function getNotificationPreferencesService(role: "candidate"): Promise<CandidateNotificationPreference>
export function getNotificationPreferencesService(role: "company"): Promise<CompanyNotificationPreference>

export function getNotificationPreferencesService( role: NonAdminUserRole): Promise<CandidateNotificationPreference | CompanyNotificationPreference> {
    return _getNotificationPreferences(role)
}

export const getUnreadNotificationsCountService = async () => {
  const url = `${process.env.API_URL}/notifications/unread`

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