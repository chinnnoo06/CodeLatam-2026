"use client"

import { BellIcon } from "@heroicons/react/24/outline"
import { HamburgerButton } from "./HamburgerButton"
import React from "react"
import Image from "next/image"
import { UserRole } from "@/schemas/enums/role.schema"
import { useHeader } from "@/hooks/ui/useHeader"
import { getProfilePhotoUrl } from "@/utils/media"
import { Link } from "@/lib/I18n/navigation"
import { Logo } from "./Logo"

type MobileNavProps = {
    menuVisible: boolean
    mobileModalRef: React.RefObject<HTMLDivElement | null>
    toggleMenu: () => void
    photoUrl: string
}

type BaseHeaderProps = {
    children: React.ReactNode
    MobileNav: React.ComponentType<MobileNavProps>
    profilePhoto: string
    role: UserRole
}

export const BaseHeader = ({ children, MobileNav, profilePhoto, role }: BaseHeaderProps) => {
    const { menuVisible, refs, actions } = useHeader()

    const photoUrl = getProfilePhotoUrl(profilePhoto, role)

    return (
        <header className="sticky top-0 z-50 font-poppins border-b border-white/10">
            <div className="absolute inset-0 bg-[#262626]" />

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.04),transparent_55%)]" />

            <div className="relative max-w-6xl px-4 mx-auto h-20 flex justify-between items-center gap-4">
                <div className="flex items-center justify-start shrink-0">
                    <div className="w-36 xl:w-40 shrink-0 transition-transform duration-300 hover:scale-[1.03]">
                        <Link href="/home" className="no-underline" aria-label="Ir al inicio">
                            <Logo />
                        </Link>
                    </div>
                </div>

                <div className="hidden lg:flex grow justify-center">
                    {children}
                </div>

                <div className="flex items-center justify-end gap-1 shrink-0">
                    <div className="hidden lg:flex items-center gap-1">
                        <Link
                            href="/notifications"
                            aria-label="Notificaciones"
                            className="relative flex items-center justify-center w-11 h-11 rounded-lg text-white/70 hover:text-white hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2A922]/50 transition-colors duration-200"
                        >
                            <BellIcon className="w-6 h-6 xl:w-7 xl:h-7" />
                        </Link>

                        <Link
                            href='/my-profile'
                            aria-label="Mi perfil"
                            className="flex items-center justify-center w-11 h-11 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2A922]/50 ml-1"
                        >
                            <Image
                                width={100}
                                height={100}
                                src={photoUrl}
                                alt='Foto de Perfil'
                                className="w-8 h-8 xl:w-9 xl:h-9 rounded-full object-cover ring-2 ring-white/15 hover:ring-white/50 transition-all duration-200"
                                priority
                            />
                        </Link>
                    </div>

                    <div className="lg:hidden">
                        <HamburgerButton
                            ref={refs.hamburgerRef}
                            open={menuVisible}
                            toggleMenu={actions.toggleMenu}
                        />
                    </div>

                </div>
            </div>

            <MobileNav
                menuVisible={menuVisible}
                mobileModalRef={refs.mobileModalRef}
                toggleMenu={actions.toggleMenu}
                photoUrl={photoUrl}
            />

        </header>
    )
}