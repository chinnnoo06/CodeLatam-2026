import { SettingsSection } from "@/components/settings/SettingsSection"
import { UpdateEmailHandle } from "@/components/settings/user/email/UpdateEmailHandle"
import { verifySession } from "@/services/server/auth/dal"
import { redirect } from "next/navigation"

export default async function EditEmailPage() {
  const session = await verifySession()

  if (session.role === "admin") {
    redirect("/")
  }

  return (
    <SettingsSection
      title="Correo ElectrÃ³nico"
      description="Actualiza el correo con el que accedes a tu cuenta. Te enviaremos un código para confirmar el cambio."
    >
      <UpdateEmailHandle email={session.profile.user.email} />
    </SettingsSection>
  )
}
