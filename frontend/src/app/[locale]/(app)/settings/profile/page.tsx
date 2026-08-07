import { SettingsSection } from "@/components/settings/SettingsSection"
import { CandidateUpdatePersonalInfoForm } from "@/components/settings/candidate/CandidateUpdatePersonalInfoForm"
import { CompanyUpdateInfoForm } from "@/components/settings/company/CompanyUpdateInfoForm"
import { verifySession } from "@/services/server/auth/dal"
import { getCatalogCandidateFormService, getCatalogCompanyFormService } from "@/services/server/catalog.service"

export default async function EditMyProfileInfoPage() {
  const session = await verifySession()

  if (session.role === "candidate") {
    const catalogs = await getCatalogCandidateFormService()

    return (
      <SettingsSection
        title="Información Personal"
        description="Actualiza tus datos personales y profesionales."
      >
        <CandidateUpdatePersonalInfoForm profile={session.profile} catalogs={catalogs} />
      </SettingsSection>
    )
  }

  if (session.role === "company") {
    const catalogs = await getCatalogCompanyFormService()

    return (
      <SettingsSection
        title="Información de la Empresa"
        description="Actualiza los datos públicos de tu empresa."
      >
        <CompanyUpdateInfoForm profile={session.profile} catalogs={catalogs} />
      </SettingsSection>
    )
  }

  return null
}
