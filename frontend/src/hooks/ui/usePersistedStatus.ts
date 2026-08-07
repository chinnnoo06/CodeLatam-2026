"use client"

import { useRef } from "react"
import { useSearchParams } from "next/navigation"
import { usePathname } from "@/lib/I18n/navigation"

type UsePersistedStatusParams<T extends string> = {
    paramKey: string          
    validValues: readonly T[] 
    basePath: string         
}

export const usePersistedStatus = <T extends string>({ paramKey, validValues, basePath }: UsePersistedStatusParams<T>): T | undefined => {
    const searchParams = useSearchParams()
    const raw = searchParams.get(paramKey)

    const currentStatus = validValues.includes(raw as T) ? (raw as T) : undefined

    const lastStatusRef = useRef<T | undefined>(currentStatus)

    const pathname = usePathname()
    const isOnBasePage = pathname === basePath

    if (isOnBasePage) {
        lastStatusRef.current = currentStatus
    }

    return isOnBasePage ? currentStatus : lastStatusRef.current
}