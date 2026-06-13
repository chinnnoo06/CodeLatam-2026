"use client"

import { ApplicationStatus } from "@/schemas/enums/status.schema"
import { applicationStatusTabLabels } from "@/utils/applicationStatus"
import { CheckCircleIcon, DocumentArrowUpIcon, EyeIcon, Squares2X2Icon, XCircleIcon } from "@heroicons/react/24/outline"

type ApplicationStatusTabsProps = {
    activeStatus: ApplicationStatus | "all"
    onStatusChange: (status: ApplicationStatus | "all") => void
}

const statuses = [
    {
        key: "all",
        label: "VER TODAS",
        icon: <Squares2X2Icon className="w-4 h-4 lg:w-4.5 lg:h-4.5" />
    },
    {
        key: "applied",
        label: applicationStatusTabLabels.applied,
        icon: <DocumentArrowUpIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5" />
    },
    {
        key: "reviewing",
        label: applicationStatusTabLabels.reviewing,
        icon: <EyeIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5" />
    },
    {
        key: "accepted",
        label: applicationStatusTabLabels.accepted,
        icon: <CheckCircleIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5" />
    },
    {
        key: "rejected",
        label: applicationStatusTabLabels.rejected,
        icon: <XCircleIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5" />
    }
] as const

export const ApplicationStatusTabs = ({ activeStatus, onStatusChange }: ApplicationStatusTabsProps) => {
    return (
        <div className="bg-white sticky">
            <div className="flex justify-center">
                {statuses.map(status => {
                    const isActive = status.key === activeStatus

                    return (
                        <button
                            key={status.key}
                            onClick={() => onStatusChange(status.key)}
                            className={`group relative flex cursor-pointer items-center gap-2 px-6 py-4 text-xs lg:text-sm transition
                                    ${isActive
                                    ? "font-medium text-[#262626] border-b-2 border-[#262626]"
                                    : "text-[#262626]/60 hover:text-[#262626] transition-colors duration-200"
                                }
                            `}
                        >
                            {status.icon}

                            <span className="hidden lg:flex">
                                {status.label}
                            </span>

                            <span className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-xl
                                            bg-[#2f2f2f] px-3 py-2 text-xs text-white shadow-lg opacity-0 scale-95 transition-all duration-150
                                            group-active:opacity-100 group-active:scale-100 lg:hidden">

                                <span className="absolute left-1/2 -top-1 h-2 w-2 -translate-x-1/2 rotate-45 bg-[#2f2f2f]" />

                                {status.label}
                            </span>

                        </button>
                    )
                })}
            </div>
        </div>
    )
}