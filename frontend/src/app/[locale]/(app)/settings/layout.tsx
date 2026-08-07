import { SettingsSidebar } from "@/components/settings/SettingsSidebar"
import { verifySession } from "@/services/server/auth/dal"
import { redirect } from "next/navigation"

export default async function SettingsLayout({
    children
}: Readonly<{
    children: React.ReactNode;
}>) {
    const session = await verifySession()

    if (session.role === "admin") {
        redirect("/")
    }

    return (
        <div className="my-5 px-5">
            <div className="flex gap-5">
                <SettingsSidebar role={session.role} name={session.profile.name} />

                <div className="flex-1 min-w-0">
                    {children}
                </div>
            </div>
        </div>
    )
}
