import { Link } from "@/lib/I18n/navigation"
import { Logo } from "../Logo"

export const AuthHeader = () => {
  return (
    <header className="sticky top-0 z-50 font-poppins border-b border-white/10">
      <div className="absolute inset-0 bg-[#262626]" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.04),transparent_55%)]" />

      <div className="relative max-w-6xl px-5 mx-auto h-20 flex items-center justify-center">
        <div className="flex items-center justify-center">
          <div className="w-36 xl:w-40 shrink-0 transition-transform duration-300 hover:scale-[1.03]">
            <Link href="/" className="no-underline" aria-label="Ir al inicio">
              <Logo />
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
