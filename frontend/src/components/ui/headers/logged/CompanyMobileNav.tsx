"use client"

import { Link, usePathname } from "@/lib/I18n/navigation"
import { BaseMobileNav } from "./BaseMobileNav"
import { UnreadBadge } from "../../UnreadBadge"
import { useTranslations } from "next-intl"
import { companyNavLinks } from "@/utils/navigation"

type ComapnyMobileNavProps = {
    menuVisible: boolean
    mobileModalRef: React.RefObject<HTMLDivElement | null>
    toggleMenu: () => void
    photoUrl: string
    unreadChatsCount: number
    unreadNotificationsCount: number
}

export const ComapnyMobileNav = ({ menuVisible, mobileModalRef, toggleMenu, photoUrl, unreadChatsCount, unreadNotificationsCount }: ComapnyMobileNavProps) => {
    const t = useTranslations("companyHeader")
    const pathname = usePathname()

    const isActive = (path: string) => pathname === path

    return (
        <BaseMobileNav
            menuVisible={menuVisible}
            mobileModalRef={mobileModalRef}
            toggleMenu={toggleMenu}
            photoUrl={photoUrl}
            unreadNotificationsCount={unreadNotificationsCount}
        >
            <div className="flex flex-col gap-1 w-full">
                {companyNavLinks.map(({ href, labelKey, showUnreadBadge }) => {
                    const active = isActive(href)
                    return (
                        <Link
                            key={href}
                            href={href}
                            onClick={toggleMenu}
                            aria-current={active ? "page" : undefined}
                            className={`
                                group relative px-5 py-2.5 rounded-lg text-sm font-medium block w-full
                                transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2A922]/50
                                ${active
                                    ? "text-[#F2A922]"
                                    : "text-white/75 hover:text-white"
                                }
                            `}
                        >
                            <span className="absolute inset-0 rounded-lg bg-white/5 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />

                            <span className="relative z-10 flex items-center gap-2">
                                {t(labelKey)}

                                {showUnreadBadge && <UnreadBadge count={unreadChatsCount} size="mobile" />}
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