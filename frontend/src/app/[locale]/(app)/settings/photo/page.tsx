import { SettingsSection } from "@/components/settings/SettingsSection"
import { UpdateProfilePhoto } from "@/components/settings/user/profilePhoto/UpdateProfilePhoto"
import { verifySession } from "@/services/server/auth/dal"
import { redirect } from "next/navigation"

export default async function EditProfilePhotoPage() {
  const session = await verifySession()

  if (session.role === "admin") {
    redirect("/")
  }

  return (
    <SettingsSection
      title="Foto de Perfil"
      description={
        session.role === "company"
          ? "Sube el logo con el que se identificará tu empresa."
          : "Sube la imagen con la que te identificarán en la plataforma."
      }
    >
      <UpdateProfilePhoto session={session} />
    </SettingsSection>
  )
}
