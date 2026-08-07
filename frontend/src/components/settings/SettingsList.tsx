"use client"

import { logout } from "@/actions/auth/logout.action"
import { Link, usePathname } from "@/lib/I18n/navigation"
import { SessionCandidate, SessionCompany } from "@/schemas/auth/session.type"
import { resetAllStores } from "@/stores/resetStores"
import { ArrowRightStartOnRectangleIcon, BellIcon, BuildingOffice2Icon, DocumentTextIcon, EnvelopeIcon, IdentificationIcon, LockClosedIcon, PhotoIcon, ScaleIcon, ShieldCheckIcon, UserCircleIcon, UserIcon } from "@heroicons/react/24/outline"
import { useQueryClient } from "@tanstack/react-query"
import { ComponentType, SVGProps } from "react"

type SettingsListItem = {
    href: string
    label: string
    icon: ComponentType<SVGProps<SVGSVGElement>>
}

type SettingsListGroup = {
    title: string
    items: SettingsListItem[]
}

const BASE_PATH = "/settings"

export type SettingsRole = SessionCandidate["role"] | SessionCompany["role"]

const roleItem: Record<SettingsRole, SettingsListItem> = {
    candidate: {
        href: `${BASE_PATH}/cv`,
        label: "Curriculum Vitae",
        icon: DocumentTextIcon,
    },
    company: {
        href: `${BASE_PATH}/rfc`,
        label: "RFC",
        icon: IdentificationIcon,
    },
}

const getGroups = (role: SettingsRole): SettingsListGroup[] => [
    {
        title: "Perfil",
        items: [
            {
                href: `${BASE_PATH}/profile`,
                label: role === "company" ? "Información de la Empresa" : "Información Personal",
                icon: role === "company" ? BuildingOffice2Icon : UserCircleIcon,
            },
            {
                href: `${BASE_PATH}/photo`,
                label: "Foto de Perfil",
                icon: PhotoIcon,
            },
            roleItem[role],
        ],
    },
    {
        title: "Cuenta",
        items: [
            {
                href: `${BASE_PATH}/username`,
                label: "Nombre de Usuario",
                icon: UserIcon,
            },
            {
                href: `${BASE_PATH}/email`,
                label: "Correo Electrónico",
                icon: EnvelopeIcon,
            },
            {
                href: `${BASE_PATH}/password`,
                label: "Contraseña",
                icon: LockClosedIcon,
            },
        ],
    },
    {
        title: "Preferencias",
        items: [
            {
                href: `${BASE_PATH}/notifications`,
                label: "Notificaciones",
                icon: BellIcon,
            },
        ],
    },
    {
        // Páginas públicas: viven fuera de /settings para que se puedan leer sin sesión
        title: "Legal",
        items: [
            {
                href: "/terms",
                label: "Términos y Condiciones",
                icon: ScaleIcon,
            },
            {
                href: "/privacy",
                label: "Política de Privacidad",
                icon: ShieldCheckIcon,
            },
        ],
    },
]

const itemClassName = "group flex items-center gap-3 p-5 rounded-lg transition-colors duration-300"

type SettingsListProps = {
    role: SettingsRole
    name: string
}

// Se usa en dos lados: como sidebar en desktop y como índice de /settings en móvil
export const SettingsList = ({ role, name }: SettingsListProps) => {
    const pathname = usePathname()

    const queryClient = useQueryClient()

    const groups = getGroups(role)

    const handleLogout = async () => {
        resetAllStores()
        queryClient.clear()
        await logout()
    }

    return (
        <div className="flex flex-col gap-6">

            <div className="flex flex-col gap-1 pb-5 border-b border-[#262626]/15">
                <h2 className="font-semibold leading-tight relative inline-block text-[#262626] text-xl lg:text-2xl">
                    Hola, {name}
                </h2>
                <p className="text-xs lg:text-sm text-[#262626]/60">
                    Administra tu perfil de CODELATAM
                </p>
            </div>

            {/* Grupos */}
            <nav className="flex flex-col gap-5">
                {groups.map(group => (
                    <div key={group.title} className="flex flex-col gap-1">
                        <span className=" mb-1 text-base lg:text-lg font-semibold text-[#262626]">
                            {group.title}
                        </span>

                        {group.items.map(item => {
                            const isActive = pathname === item.href
                            const Icon = item.icon

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`${itemClassName}
                                        ${isActive
                                            ? "bg-[#262626]/10 text-[#262626]"
                                            : "text-[#262626]/75 hover:bg-[#262626]/5 hover:text-[#262626]"
                                        }
                                    `}
                                >
                                    <Icon
                                        className={`h-5 w-5 shrink-0 transition-colors duration-300
                                            ${isActive ? "text-[#F2A922]" : "text-[#262626]/75 group-hover:text-[#262626]"}
                                        `}
                                    />

                                    <span className="text-xs lg:text-sm font-medium">
                                        {item.label}
                                    </span>
                                </Link>
                            )
                        })}
                    </div>
                ))}
            </nav>

            {/* Cerrar sesión: acción, no ruta */}
            <div className="pt-5 border-t border-[#262626]/15">
                <button
                    type="button"
                    onClick={handleLogout}
                    className={`${itemClassName} w-full cursor-pointer text-red-600/75 hover:bg-red-50 hover:text-red-600`}
                >
                    <ArrowRightStartOnRectangleIcon className="h-5 w-5 shrink-0" />

                    <span className="text-xs lg:text-sm font-medium">
                        Cerrar Sesión
                    </span>
                </button>
            </div>
        </div>
    )
}
