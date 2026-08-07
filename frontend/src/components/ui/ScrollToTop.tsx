"use client"

import { useEffect } from "react"
import { usePathname } from "@/lib/I18n/navigation"

export const ScrollToTop = () => {
  const pathname = usePathname()

  useEffect(() => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        window.scrollTo(0, 0)
      })
    })
  }, [pathname])

  return null
}