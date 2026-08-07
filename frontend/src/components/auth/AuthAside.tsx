import Image from "next/image"
import { Link } from "@/lib/I18n/navigation"
import { Logo } from "@/components/ui/Logo"

export const AuthAside = () => {
    return (
        <aside className="relative hidden bg-[#262626] lg:block">
            <div className="sticky top-0 flex h-svh flex-col overflow-hidden">
                <Image
                    src="/authBackground.webp"
                    alt=""
                    fill
                    priority
                    sizes="(min-width: 1024px) 50vw, 0px"
                    className="object-cover"
                />

                <div className="absolute inset-0 bg-[#262626]/80" />

                <div className="relative flex h-full flex-col items-center justify-between px-5 py-10">
                    <div className="w-36 xl:w-40 shrink-0 transition-transform duration-300 hover:scale-[1.03]">
                        <Link href="/" className="no-underline" aria-label="Ir al inicio">
                            <Logo />
                        </Link>
                    </div>

                    <p className="max-w-xl text-center text-lg leading-relaxed text-white">
                        Conecta con empresas, descubre vacantes verificadas y crece junto a la mejor comunidad dev de Latinoamérica.
                    </p>
                </div>
            </div>
        </aside>
    )
}
