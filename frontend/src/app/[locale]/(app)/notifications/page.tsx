import { Notifications } from "@/components/notifications/Notifications";
import { NotificationsOptionsTrigger } from "@/components/notifications/NotificationsOptionsTrigger";
import { ContentTabs } from "@/components/ui/ContentTabs";
import { surface } from "@/utils/styles/surface";
import { EnvelopeIcon, Squares2X2Icon } from "@heroicons/react/24/outline";

export default function NotificationsPage() {
    return (
        <div className="flex flex-col my-5 px-5">
            <div className={`${surface} p-5`}>
                <div className="flex justify-between items-start gap-5 mb-5">
                    <div className="flex flex-col gap-2">
                        <h2 className="text-[#262626] font-bold leading-tight text-xl lg:text-2xl relative inline-block">
                            Mis Notificaciones
                        </h2>

                        <p className="text-sm lg:text-base text-[#262626]/75">
                            Consulta tu actividad reciente y mantente al día con lo que pasa en tu perfil.
                        </p>
                    </div>

                    <NotificationsOptionsTrigger />
                </div>

                <ContentTabs
                    defaultTab="withoutFilter"
                    queryKey="unread"
                    navigateMode="client"
                    tabs={[
                        {
                            key: "withoutFilter",
                            label: "VER TODAS",
                            icon: <Squares2X2Icon className="w-4 h-4 lg:w-4.5 lg:h-4.5 stroke-2" />,
                            href: "/notifications"
                        },
                        {
                            key: "true",
                            label: "VER NO LEÍDAS",
                            icon: <EnvelopeIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5 stroke-2" />
                        }
                    ]}
                />
            </div>

            <Notifications />
        </div>
    )
}
