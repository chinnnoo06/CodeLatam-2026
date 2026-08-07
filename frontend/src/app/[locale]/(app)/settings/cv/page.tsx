import { SettingsSection } from "@/components/settings/SettingsSection"
import { UpdateCv } from "@/components/settings/candidate/cv/UpdateCv"
import { verifySession } from "@/services/server/auth/dal"

export default async function EditCvPage() {
  const session = await verifySession("candidate")

  return (
    <SettingsSection
      title="Curriculum Vitae"
      description="Sube o reemplaza tu CV en formato PDF."
    >
      <UpdateCv cv={session.profile.cv} />
    </SettingsSection>
  )
}
