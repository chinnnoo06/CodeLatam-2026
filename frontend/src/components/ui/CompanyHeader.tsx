"use client"

import { useAuthStore } from "@/stores/authStore"
import { BaseHeader } from "./BaseHeader"
import { ComapnyMobileNav } from "./CompanyMobileNav"
import { useTranslations } from "next-intl"
import { usePathname } from "next/navigation"
import { companyNavLinks } from "@/utils/navigation"
import { Link } from "@/lib/I18n/navigation"

export const CompanyHeader = () => {
    const t = useTranslations("companyHeader")
    const company = useAuthStore(store => store.company)
    const role = useAuthStore(store => store.role)

    const pathname = usePathname()

    const isActive = (path: string) => pathname === path

    if (!company || !role) return

    return (
        <BaseHeader
            profilePhoto={company.user.profilePhoto}
            role={role}
            MobileNav={ComapnyMobileNav}
        >
            <nav className="hidden lg:flex gap-1 items-center justify-center bg-black/20 backdrop-blur-md p-1.5 rounded-xl border border-white/5">
                {companyNavLinks.map(({ href, labelKey }) => {
                    const active = isActive(href)
                    return (
                        <Link
                            key={href}
                            href={href}
                            aria-current={active ? "page" : undefined}
                            className={`
                                group relative px-4 py-2 rounded-lg text-sm xl:text-base font-medium
                                transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2A922]/50
                                ${active
                                    ? "text-[#F2A922]"
                                    : "text-white/70 hover:text-white"
                                }
                            `}
                        >
                            <span className="absolute inset-0 rounded-lg bg-white/5 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                            
                            <span className="relative z-10">
                                {t(labelKey)}
                            </span>

                            {active && (
                                <span className="absolute inset-0 rounded-lg bg-[#F2A922]/10 border border-[#F2A922]/15 pointer-events-none" />
                            )}
                        </Link>
                    )
                })}
            </nav>
        </BaseHeader>
    )
}