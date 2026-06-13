import { CandidateEditProfile } from "@/components/profile/candidate/edit/CandidateEditProfile"
import { CompanyEditProfile } from "@/components/profile/company/edit/CompanyEditProfile"
import { verifySession } from "@/services/server/auth/dal"

export default async function EditMyProfilePage() {
  const session = await verifySession()

  return (
    <div className="my-5 lg:my-10 px-4">
      <div className="flex flex-col gap-2 mb-6">
        <h2 className="text-[#262626] font-bold leading-tight text-3xl lg:text-4xl relative inline-block">
          Editar tu Perfil
        </h2>

        <p className="text-sm lg:text-base text-[#262626]/75 ">
          Actualiza tu información profesional para mantener tu perfil al día.
        </p>
      </div>

      {session.role === "candidate" && (
        <CandidateEditProfile session={session} />
      )}

      {session.role === "company" && (
        <CompanyEditProfile session={session} />
      )}

    </div>
  )
}