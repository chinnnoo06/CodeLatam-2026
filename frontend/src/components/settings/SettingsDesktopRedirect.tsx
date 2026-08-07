"use client"

import { useIsDesktop } from "@/hooks/ui/useIsDesktop"
import { useRouter } from "@/lib/I18n/navigation"
import { useEffect } from "react"

export const SettingsDesktopRedirect = () => {
    const router = useRouter()
    const isDesktop = useIsDesktop()

    useEffect(() => {
        if (!isDesktop) return

        router.replace("/settings/profile")
    }, [isDesktop, router])

    return null
}
