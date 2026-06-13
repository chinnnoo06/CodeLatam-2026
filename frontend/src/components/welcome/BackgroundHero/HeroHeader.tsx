"use client"

import { useEffect, useState } from "react"
import Logo from "../../ui/Logo"
import { Link } from "@/lib/I18n/navigation"
import { useHeader } from "@/hooks/ui/useHeader"
import { HamburgerButton } from "../../ui/HamburgerButton"
import { AuthModal } from "../../ui/AuthModal"
import { fourthButton, thirdButton } from "@/utils/styles/button"

export const HeroHeader = () => {
    const { menuVisible, refs, actions } = useHeader()
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 60)
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => window.removeEventListener("scroll", onScroll)
    }, [])

    return (
        <>
            <header
                className={["fixed z-20 border overflow-hidden", "transition-all duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]",
                    scrolled
                        ? " max-w-6xl mx-auto  top-3 left-3 right-3 rounded-[14px] bg-[#262626] border-white/5 backdrop-blur-[20px] shadow-[0_4px_28px_rgba(0,0,0,0.55),0_1px_0_rgba(255,255,255,0.05)_inset]"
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
                <div className="relative px-5 lg:px-8 h-20 flex items-center justify-between">

                    <Link
                        href="/"
                        aria-label="Ir al inicio"
                        className=" w-36 xl:w-40 shrink-0 transition-transform duration-300 hover:scale-[1.03]"
                    >
                        <Logo />
                    </Link>

                    <div className="hidden lg:flex items-center gap-2.5">
                        <Link href="/login" className={fourthButton}
                        >
                            Iniciar sesión
                        </Link>

                        <Link href="/register/candidate" className={thirdButton}
                        >
                            Crear cuenta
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
            </header>

            <AuthModal
                open={menuVisible}
                toggleMenu={actions.toggleMenu}
                mobileModalRef={refs.mobileModalRef}
            />
        </>
    )
}
