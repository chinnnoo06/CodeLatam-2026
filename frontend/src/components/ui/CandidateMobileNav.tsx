"use client"

import { usePathname } from "next/navigation"
import { BaseMobileNav } from "./BaseMobileNav"
import { useTranslations } from "next-intl"
import { candidateNavLinks } from "@/utils/navigation"
import { Link } from "@/lib/I18n/navigation"

type CandidateMobileNavProps = {
    menuVisible: boolean
    mobileModalRef: React.RefObject<HTMLDivElement | null>
    toggleMenu: () => void
    photoUrl: string
}

export const CandidateMobileNav = ({ menuVisible, mobileModalRef, toggleMenu, photoUrl }: CandidateMobileNavProps) => {
    const t = useTranslations("candidateHeader")
    const pathname = usePathname()

    const isActive = (path: string, exact = true) => {
        return exact
            ? pathname === path
            : pathname.startsWith(path)
    }

    return (
        <BaseMobileNav
            menuVisible={menuVisible}
            mobileModalRef={mobileModalRef}
            toggleMenu={toggleMenu}
            photoUrl={photoUrl}
        >
            <div className="flex flex-col gap-1 w-full">
                {candidateNavLinks.map(({ href, labelKey, exact, matchPath }) => {
                    const active = isActive(matchPath ?? href, exact)
                    return (
                        <Link
                            key={href}
                            href={href}
                            onClick={toggleMenu}
                            aria-current={active ? "page" : undefined}
                            className={`
                                group relative px-4 py-2.5 rounded-lg text-sm font-medium block w-full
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
            </div>
        </BaseMobileNav>
    )
}