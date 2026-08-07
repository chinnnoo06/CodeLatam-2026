import { Link } from "@/lib/I18n/navigation"
import { surface } from "@/utils/styles/surface"
import { ChevronLeftIcon } from "@heroicons/react/24/outline"
import { ReactNode } from "react"

type SettingsSectionProps = {
    title: string
    description: string
    children: ReactNode
}

export const SettingsSection = ({ title, description, children }: SettingsSectionProps) => {
    return (
        <section className="flex flex-col gap-5">

            <div className={`flex flex-col gap-1 p-5 ${surface}`}>

                <Link href="/settings" className="md:hidden flex items-center gap-1 mb-2 text-xs text-[#262626]/75 hover:text-[#262626] transition-colors duration-300">
                    <ChevronLeftIcon className="h-4 w-4 shrink-0" />
                    Ajustes
                </Link>

                <h2 className="text-xl lg:text-2xl font-bold text-[#262626] leading-tight">
                    {title}
                </h2>

                <p className="text-xs lg:text-sm text-[#262626]/75">
                    {description}
                </p>
            </div>

            <div className={`p-6 ${surface}`}>
                <div>
                    {children}
                </div>
            </div>
        </section>
    )
}
