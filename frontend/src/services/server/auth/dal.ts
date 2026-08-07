import "server-only"
import { cache } from "react"
import { redirect } from "next/navigation"
import { CandidateSchema } from "../../../schemas/user/candidate/candidate.schema"
import { getToken } from "./token"
import { AdminSchema } from "../../../schemas/admin/admin.schema"
import { UserRole } from "@/schemas/enums.schema"
import { CompanySchema } from "@/schemas/user/company/company.schema"
import { SessionAdmin, SessionCandidate, SessionCompany } from "@/schemas/auth/session.type"

const _verifySession = cache(async (expectedRole?: UserRole) => {
    const token = await getToken()

    if (!token) {
        redirect("/")
    }

    const url = `${process.env.API_URL}/users/active-profile`

    const req = await fetch(url, {
        headers: {
            Authorization: `Bearer ${token}`,
            Origin: process.env.NEXT_PUBLIC_DOMAIN as string
        }
    })

    if (!req.ok) {
        redirect("/")
    }

    const session = await req.json()
    const profile = session.profile

    if (expectedRole && profile.user.role !== expectedRole) {
        redirect("/")
    }

    if (profile.user.role === "candidate") {
        const result = CandidateSchema.safeParse(profile)

        if (!result.success) redirect("/")

        return {
            profile: result.data,
            role: "candidate" as const
        }
    }

    if (profile.user.role === "company") {
        const result = CompanySchema.safeParse(profile)

        if (!result.success) {
            redirect("/")
        }
        return {
            profile: result.data,
            role: "company" as const
        }
    }

    if (profile.user.role === "admin") {
        const result = AdminSchema.safeParse(profile)

        if (!result.success) {
            redirect("/")
        }
        return {
            profile: result.data,
            role: "admin" as const
        }
    }


    redirect("/")
})


export function verifySession(expectedRole: "candidate"): Promise<SessionCandidate>
export function verifySession(expectedRole: "company"): Promise<SessionCompany>
export function verifySession(expectedRole: "admin"): Promise<SessionAdmin>
export function verifySession(): Promise<SessionCandidate | SessionCompany | SessionAdmin>

export function verifySession(expectedRole?: UserRole): Promise<SessionCandidate | SessionCompany | SessionAdmin> {
    return _verifySession(expectedRole)
}