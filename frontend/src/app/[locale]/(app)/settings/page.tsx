import { SettingsDesktopRedirect } from "@/components/settings/SettingsDesktopRedirect"
import { SettingsList } from "@/components/settings/SettingsList"
import { verifySession } from "@/services/server/auth/dal"
import { surface } from "@/utils/styles/surface"
import { redirect } from "next/navigation"

export default async function SettingsPage() {
    const session = await verifySession()

    if (session.role === "admin") {
        redirect("/")
    }

    return (
        <>
            <SettingsDesktopRedirect />

            <div className={`lg:hidden p-5 ${surface}`}>
                <SettingsList role={session.role} name={session.profile.name} />
            </div>
        </>
    )
}
