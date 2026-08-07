"use client"

import { useEffect, useState } from "react"
import { Link } from "@/lib/I18n/navigation"
import { useHeader } from "@/hooks/ui/useHeader"
import { fourthButton, thirdButton } from "@/utils/styles/button"
import { Logo } from "@/components/ui/Logo"
import { HamburgerButton } from "../../HamburgerButton"
import { WelcomeMobileNav } from "./WelcomeMobileNav"
import { welcomeNavLinks } from "@/utils/navigation"
import { useTranslations } from "next-intl"

export const WelcomeHeader = () => {
    const t = useTranslations("welcomeHeader")
    const { menuVisible, activeSection, refs, actions } = useHeader(
        welcomeNavLinks.map((l) => l.id)
    )
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 60)

        onScroll()
        const raf = requestAnimationFrame(onScroll)

        window.addEventListener("scroll", onScroll, { passive: true })
        return () => {
            cancelAnimationFrame(raf)
            window.removeEventListener("scroll", onScroll)
        }
    }, [])

    return (
        <>
            <header
                className={["fixed z-20 border overflow-hidden", "transition-all duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] max-w-7xl mx-auto",
                    scrolled
                        ? "top-4 left-4 right-4 rounded-[14px] bg-[#262626] border-white/5 backdrop-blur-[20px] shadow-[0_4px_28px_rgba(0,0,0,0.55),0_1px_0_rgba(255,255,255,0.05)_inset]"
                        : "top-0 left-0 right-0 rounded-none bg-transparent border-transparent backdrop-blur-[0px] shadow-[0_0px_0px_rgba(0,0,0,0)]",
                ].join(" ")}
            >
                <div
                    className={[
                        "absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.04),transparent_55%)]",
                        "transition-opacity duration-500 ease-out",
                        scrolled ? "opacity-100" : "opacity-0",
                    ].join(" ")}
                />
                <div className="relative h-20 flex items-center justify-between px-5">

                    <Link
                        href="/"
                        aria-label="Ir al inicio"
                        className=" w-36 xl:w-40 shrink-0 transition-transform duration-300 hover:scale-[1.03]"
                    >
                        <Logo />
                    </Link>

                    <nav className="hidden lg:flex items-center gap-1" aria-label="Secciones">
                        {welcomeNavLinks.map((item) => {
                            const active = activeSection === item.id
                            return (
                                <Link
                                    key={item.id}
                                    href={`#${item.id}`}
                                    aria-current={active ? "true" : undefined}
                                    onClick={(e) => {
                                        e.preventDefault()
                                        actions.scrollToSection(item.id)
                                    }}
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

                                    {t(item.labelKey)}

                                    {active && (
                                        <span className="absolute inset-0 rounded-lg bg-[#F2A922]/10 border border-[#F2A922]/15 pointer-events-none group-hover:opacity-100 transition-opacity duration-200" />
                                    )}
                                </Link>
                            )
                        })}

                        <div className="flex gap-2 pl-1">
                            <Link href="/login" className={`${fourthButton} text-xs! xl:text-sm!`}
                            >
                                Iniciar sesión
                            </Link>

                            <Link href="/register/candidate" className={`${thirdButton} text-xs! xl:text-sm!`}
                            >
                                Crear cuenta
                            </Link>

                        </div>
                    </nav>

                    <div className="lg:hidden">
                        <HamburgerButton
                            ref={refs.hamburgerRef}
                            open={menuVisible}
                            toggleMenu={actions.toggleMenu}
                        />
                    </div>
                </div>
            </header>

            <WelcomeMobileNav
                open={menuVisible}
                toggleMenu={actions.toggleMenu}
                mobileModalRef={refs.mobileModalRef}
                activeSection={activeSection}
                onNavigate={actions.scrollToSection}
            />
        </>
    )
}