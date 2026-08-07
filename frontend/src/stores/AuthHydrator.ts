"use client"

import { useEffect } from "react"
import { useAuthStore } from "./authStore"
import { AuthUser } from "@/schemas/user/user.schema"

export const AuthHydrator = ({ id, publicId, role }: AuthUser) => {
  const setUser = useAuthStore((s) => s.setUser)

  useEffect(() => {
    setUser({ id, publicId, role })
  }, [id, publicId, role, setUser])

  return null
}