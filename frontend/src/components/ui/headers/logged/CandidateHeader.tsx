"use client"

import { BaseHeader } from "./BaseHeader"
import { useTranslations } from "next-intl"
import { Link, usePathname } from "@/lib/I18n/navigation"
import { candidateNavLinks } from "@/utils/navigation"
import { CandidateMobileNav } from "./CandidateMobileNav"
import { UnreadBadge } from "../../UnreadBadge"
import { useGetUnreadSocialChatsCount } from "@/hooks/social/socialChat/useGetUnreadSocialChatsCount"
import { LoggedHeaderProps } from "./types/loggedHeaders.types"
import { useGetUnreadNotificationsCount } from "@/hooks/social/notification/useGetUnreadNotificationsCount"

export const CandidateHeader = ({ initialUnreadChatsCount, initialUnreadNotificationsCount, profilePhoto, role }: LoggedHeaderProps) => {
    const t = useTranslations("candidateHeader")

    const pathname = usePathname()

    const { unreadCount: unreadChatsCount } = useGetUnreadSocialChatsCount({ initialData: initialUnreadChatsCount })
    const { unreadCount: unreadNotificationsCount } = useGetUnreadNotificationsCount({ initialData: initialUnreadNotificationsCount })

    const isActive = (path: string, exact = true) => {
        return exact
            ? pathname === path
            : pathname.startsWith(path)
    }

    return (
        <BaseHeader
            profilePhoto={profilePhoto}
            role={role}
            MobileNav={CandidateMobileNav}
            unreadChatsCount={unreadChatsCount}
            unreadNotificationsCount={unreadNotificationsCount}
        >
            <nav className="hidden lg:flex gap-1 items-center justify-center">
                {candidateNavLinks.map(({ href, labelKey, exact, matchPath, showUnreadBadge }) => {
                    const active = isActive(matchPath ?? href, exact)
                    return (
                        <Link
                            key={href}
                            href={href}
                            aria-current={active ? "page" : undefined}
                            className={`
                                group relative px-3 py-1.5 rounded-lg text-sm xl:text-base font-medium
                                transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2A922]/50
                                ${active
                                    ? "text-[#F2A922]"
                                    : "text-white/75 hover:text-white"
                                }
                            `}
                        >
                            <span className="absolute inset-0 rounded-lg bg-white/5 opacity-0 transition-opacity duration-200 group-hover:opacity-100" />

                            <span className="relative z-10 flex items-center gap-1">
                                {t(labelKey)}

                                {showUnreadBadge && <UnreadBadge count={unreadChatsCount} />}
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