import { SettingsList, SettingsRole } from "@/components/settings/SettingsList"
import { surface } from "@/utils/styles/surface"

type SettingsSidebarProps = {
    role: SettingsRole
    name: string
}

export const SettingsSidebar = ({ role, name }: SettingsSidebarProps) => {
    return (
        <aside className="hidden lg:block w-72 lg:w-80 shrink-0">
            <div className={`sticky top-24 p-5 ${surface}`}>
                <SettingsList role={role} name={name} />
            </div>
        </aside>
    )
}
