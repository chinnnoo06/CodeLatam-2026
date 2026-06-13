import { Link } from "@/lib/I18n/navigation"

export const AuthModalContent = ({ toggleMenu }: { toggleMenu: () => void }) => {
    return (
        <>
            <div className="flex flex-col gap-0.5 text-center">
                <span className="text-white font-semibold text-base">
                    Bienvenido a CODE
                    <span className="text-[#F2A922]">LATAM</span>
                </span>

                <span className="text-white/45 text-xs">
                    La plataforma dev líder en México
                </span>
            </div>

            <div className="h-px bg-white/8" />

            <div className="flex flex-col gap-3">
                <Link
                    href="/login"
                    onClick={toggleMenu}
                    className="flex items-center justify-between px-4 py-3.5 rounded-xl border border-white/10 bg-white/5"
                >
                    <div className="flex flex-col gap-0.5">
                        <span className="text-white text-xs lg:text-sm font-medium">
                            Iniciar sesión
                        </span>

                        <span className="text-white/50 text-[10px] lg:text-xs">
                            Accede a tu cuenta existente
                        </span>
                    </div>

                    <svg
                        className="w-4 h-4 text-white/30"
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
                    className="flex items-center justify-between px-4 py-3.5 rounded-xl border border-[#F2A922]/30 bg-[#F2A922]/10"
                >
                    <div className="flex flex-col gap-0.5">
                        <span className="text-[#F2A922] text-xs lg:text-sm font-semibold">
                            Crear cuenta
                        </span>

                        <span className="text-[#F2A922]/50 text-[10px] lg:text-xs">
                            Unete a la comunidad
                        </span>
                    </div>

                    <svg
                        className="w-4 h-4 text-[#F2A922]/50"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                </Link>
            </div>

            <span className="text-center text-white/50 text-[10px] lg:text-xs tracking-wide">
                +100K devs ya están adentro
            </span>
        </>
    )
}
