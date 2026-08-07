import { SettingsSection } from "@/components/settings/SettingsSection"
import { UpdateRfcHandler } from "@/components/settings/company/rfc/UpdateRfcHandler"
import { verifySession } from "@/services/server/auth/dal"

export default async function EditRfcPage() {
  const session = await verifySession("company")

  return (
    <SettingsSection
      title="RFC"
      description="Actualiza tu RFC y tu constancia de situación fiscal."
    >
      <UpdateRfcHandler profile={session.profile} />
    </SettingsSection>
  )
}
