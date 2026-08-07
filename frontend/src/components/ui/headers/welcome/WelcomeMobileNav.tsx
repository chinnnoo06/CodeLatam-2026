import { RefObject } from "react"
import { motion } from "framer-motion"
import { useLockBodyScroll } from "@/hooks/ui/useLockBodyScroll"
import { useDraggableModal } from "@/hooks/ui/useDraggableModal"
import { Link } from "@/lib/I18n/navigation"
import { welcomeNavLinks } from "@/utils/navigation"
import { useTranslations } from "next-intl"

type WelcomeMobileNavProps = {
    open: boolean
    toggleMenu: () => void
    mobileModalRef: RefObject<HTMLDivElement | null>
    activeSection?: string
    onNavigate?: (id: string) => void
}

export const WelcomeMobileNav = ({ open, toggleMenu, mobileModalRef, activeSection, onNavigate }: WelcomeMobileNavProps) => {
    const t = useTranslations("welcomeHeader")
    useLockBodyScroll(open)
    const { y, controls, handleDrag, handleDragEnd } = useDraggableModal(toggleMenu)

    return (
        <>
            <div className={`
                    lg:hidden fixed inset-0 z-40 bg-black/40 backdrop-blur-sm
                    transition-opacity duration-300
                    ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
                `}
                onClick={toggleMenu}
            />

            <div className={`
                    lg:hidden
                    fixed bottom-0 left-0 right-0 z-50 
                    transition-transform duration-300 ease-out
                    ${open ? "translate-y-0" : "translate-y-full"}
                `}
            >
                <motion.div
                    ref={mobileModalRef}
                    drag="y"
                    dragControls={controls}
                    dragListener={false}
                    dragConstraints={{ top: 0, bottom: 0 }}
                    style={{ y }}
                    onDrag={handleDrag}
                    onDragEnd={handleDragEnd}
                    onClick={(e) => e.stopPropagation()}
                    className="relative bg-[#262626] border-t border-white/25 rounded-t-2xl px-5 pb-5 shadow-2xl"
                >

                    <div className="flex justify-center pt-2 cursor-grab active:cursor-grabbing"
                        onPointerDown={(e) => controls.start(e)}
                    >
                        <div className="w-10 h-1 bg-white/25 rounded-full mx-auto" onPointerDown={(e) => controls.start(e)} />
                    </div>

                    <div className="flex flex-col gap-5 pt-5">
                        <div className="flex flex-col gap-0.5 text-center">
                            <span className="text-white font-semibold text-base">
                                Bienvenido a CODE
                                <span className="text-[#F2A922]">LATAM</span>
                            </span>

                            <span className="text-white/75 text-xs">
                                La plataforma dev líder en México
                            </span>
                        </div>

                        <div className="flex flex-col gap-3">
                            <Link
                                href="/login"
                                onClick={toggleMenu}
                                className="flex items-center justify-between px-5 py-3.5 rounded-lg border border-white/25 bg-white/5"
                            >
                                <div className="flex flex-col gap-0.5">
                                    <span className="text-white text-sm font-medium">
                                        Iniciar sesión
                                    </span>

                                    <span className="text-white/75 text-xs">
                                        Accede a tu cuenta existente
                                    </span>
                                </div>

                                <svg
                                    className="w-4 h-4 text-white/75"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                </svg>
                            </Link>

                            <Link
                                href="/register/candidate"
                                onClick={toggleMenu}
                                className="flex items-center justify-between px-5 py-3.5 rounded-lg border border-[#F2A922]/25 bg-[#F2A922]/10"
                            >
                                <div className="flex flex-col gap-0.5">
                                    <span className="text-[#F2A922] text-sm font-semibold">
                                        Crear cuenta
                                    </span>

                                    <span className="text-[#F2A922]/75 text-xs">
                                        Unete a la comunidad
                                    </span>
                                </div>

                                <svg
                                    className="w-4 h-4 text-[#F2A922]/75"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                </svg>
                            </Link>
                        </div>

                        {welcomeNavLinks && welcomeNavLinks.length > 0 && onNavigate && (
                            <>
                                <div className="h-px bg-white/25" />

                                <nav className="flex flex-col" aria-label="Secciones">
                                    {welcomeNavLinks.map((item) => {
                                        const active = activeSection === item.id
                                        return (
                                            <a
                                                key={item.id}
                                                href={`#${item.id}`}
                                                aria-current={active ? "true" : undefined}
                                                onClick={(e) => {
                                                    e.preventDefault()
                                                    onNavigate(item.id)
                                                }}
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

                                                <span className="relative z-10">
                                                    {t(item.labelKey)}
                                                </span>

                                                {active && (
                                                    <span className="absolute inset-0 rounded-lg bg-[#F2A922]/10 border border-[#F2A922]/15 pointer-events-none" />
                                                )}
                                            </a>
                                        )
                                    })}
                                </nav>
                            </>
                        )}

                        <span className="text-center text-white/75 text-xs tracking-wide">
                            +100K devs ya están adentro
                        </span>
                    </div>
                </motion.div>
            </div>
        </>
    )
}