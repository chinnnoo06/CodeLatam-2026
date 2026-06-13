"use client"

import { useEffect } from "react"
import { useAuthStore } from "./authStore"
import { Candidate } from "@/schemas/candidate/candidate.schema"
import { Company } from "@/schemas/company/company.schema"
import { UserRole } from "@/schemas/enums/role.schema"

type AuthHydratorProps = {
    user: Candidate | Company
    role: UserRole
}

export const AuthHydrator = ({ user, role }: AuthHydratorProps) => {
    const setSession = useAuthStore(state => state.setSession)

    useEffect(() => {
        setSession({ user, role })
    }, [user, role, setSession])

    return null
}