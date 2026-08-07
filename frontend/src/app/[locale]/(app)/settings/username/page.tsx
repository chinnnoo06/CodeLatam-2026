import { SettingsSection } from "@/components/settings/SettingsSection"
import { UpdateUserNameForm } from "@/components/settings/user/UpdateUserNameForm"
import { verifySession } from "@/services/server/auth/dal"
import { redirect } from "next/navigation"

export default async function EditUserNamePage() {
  const session = await verifySession()

  if (session.role === "admin") {
    redirect("/")
  }

  return (
    <SettingsSection
      title="Nombre de Usuario"
      description="Cambia el nombre con el que te identifican en la plataforma."
    >
      <UpdateUserNameForm userName={session.profile.user.userName} />
    </SettingsSection>
  )
}
