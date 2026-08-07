"use client"

import { logout } from "@/actions/auth/logout.action"
import { Link, useRouter, usePathname } from "@/lib/I18n/navigation"
import { resetAllStores } from "@/stores/resetStores"
import { ShieldCheckIcon } from "@heroicons/react/24/outline"
import { useQueryClient } from "@tanstack/react-query"
import { useLocale, useTranslations } from "next-intl"

export const Footer = ({ isAuth }: { isAuth: boolean }) => {
    const t = useTranslations("footer")
    const queryClient = useQueryClient()

    const router = useRouter()
    const pathname = usePathname()

    const currentLocale = useLocale()

    const handleLocaleChange = (newLocale: string) => {
        router.push(pathname, { locale: newLocale })
    }

    return (
        <div className="font-poppins">
            <footer className="max-w-6xl mx-auto px-5 p-5">

                <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs lg:text-sm text-[#262626]/75">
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

                <div className="flex flex-col justify-center gap-5 items-center mt-5 text-center text-xs lg:text-sm text-[#262626]/75">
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