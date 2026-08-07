import { UpdateNotificationPreferencesForm } from "@/components/settings/user/UpdateNotificationPreferencesForm";
import { SettingsSection } from "@/components/settings/SettingsSection";
import { verifySession } from "@/services/server/auth/dal";
import { getNotificationPreferencesService } from "@/services/server/social/notification.service";
import { redirect } from "next/navigation";

export default async function EditNotificationPreferencesPage() {
    const session = await verifySession()

    if (session.role === "admin") {
        redirect("/")
    }

    const preferences = session.role === "candidate"
        ? await getNotificationPreferencesService(session.role) 
        : await getNotificationPreferencesService(session.role) 

    return (
        <SettingsSection
            title="Preferencias de Notificaciones"
            description="Administra tus preferencia de notificaciones."
        >
            <UpdateNotificationPreferencesForm preferences={preferences} role={session.role} />
        </SettingsSection>
    )
}
