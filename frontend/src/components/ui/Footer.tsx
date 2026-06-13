"use client"

import { logout } from "@/actions/auth/logout.action"
import { Link } from "@/lib/I18n/navigation"
import { useAuthStore } from "@/stores/authStore"
import { resetAllStores } from "@/stores/resetStores"
import { ShieldCheckIcon } from "@heroicons/react/24/outline"
import { useQueryClient } from "@tanstack/react-query"
import { useTranslations } from "next-intl"
import { useRouter, usePathname } from "next/navigation"

export const Footer = () => {
    const t = useTranslations("footer")
    const candidate = useAuthStore(store => store.candidate)
    const company = useAuthStore(store => store.company)

    const queryClient = useQueryClient()

    const router = useRouter()
    const pathname = usePathname()

    const isAuth = candidate !== null || company !== null

    const handleLocaleChange = (newLocale: string) => {
        const segments = pathname.split("/").filter(Boolean)

        segments.shift()

        const newPath = `/${newLocale}/${segments.join("/")}`

        router.push(newPath)
    }

    const currentLocale = pathname.split("/")[1] || "es"

    return (
        <div className="bg-white font-poppins">
            <footer className="max-w-6xl mx-auto px-4 pb-5 lg:pb-10">

                <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs lg:text-sm text-[#262626]/75">
                    <Link href='/explore' className="hover:underline">{t("explore")}</Link>
                    {isAuth && <Link href='/jobs' className="hover:underline">{t("findJobs")}</Link>}
                    <a href="#" className="hover:underline">{t("faq")}</a>
                    <a href="#" className="hover:underline">{t("privacy")}</a>
                    <a href="#" className="hover:underline">{t("terms")}</a>
                    <a href="#" className="hover:underline">{t("cookies")}</a>

                    {isAuth && (
                        <button
                            className="hover:underline"
                            onClick={async () => {
                                resetAllStores()
                                queryClient.clear()
                                await logout()
                            }}
                        >
                            Cerrar Sesión
                        </button>
                    )}
                </div>

                <div className="flex flex-col justify-center gap-4 items-center mt-6 text-center text-xs lg:text-sm text-[#262626]/75">
                    <p className="flex items-center gap-1">
                        <select
                            className="bg-transparent outline-none cursor-pointer"
                            value={currentLocale}
                            onChange={(e) => handleLocaleChange(e.target.value)}
                        >
                            <option value="es">Español</option>
                            <option value="en">English</option>
                        </select>
                        · © {new Date().getFullYear()} CODELATAM
                    </p>

                    <div className="text-center md:text-right">
                        <p className="flex items-center gap-1">
                            <ShieldCheckIcon className="w-3.5 h-3.5 lg:h-4 lg:w-4" />
                            Sitio web seguro
                        </p>
                    </div>
                </div>

            </footer>
        </div>
    )
}