import { SettingsSection } from "@/components/settings/SettingsSection"
import { UpdatePasswordForm } from "@/components/settings/user/UpdatePasswordForm"

export default async function EditPasswordPage() {
  return (
    <SettingsSection
      title="ContraseÃ±a"
      description="Cambia tu contraseña para mantener segura tu cuenta."
    >
      <UpdatePasswordForm />
    </SettingsSection>
  )
}
