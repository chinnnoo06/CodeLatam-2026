import { HandleCreateComapanyAccount } from "@/components/auth/register/company/HandleCreateCompanyAccount"
import { Link } from "@/lib/I18n/navigation"
import { getCatalogCompanyFormService } from "@/services/server/catalog.service"

export default async function CreateCompanyAccountPage() {
  const catalogForm = await getCatalogCompanyFormService()

  return (
    <div className="flex justify-center items-center max-w-4xl mx-auto">
      <div className='flex flex-col w-full'>
        <div className="flex flex-col gap-2 text-center mb-5">
          <h2 className="text-[#262626] font-bold leading-tight text-[2.5rem] lg:text-[3rem] relative inline-block">
            Diseña tu perfil de Empresa
          </h2>

          <p className="text-sm lg:text-base text-[#262626]/75">
            Completa los siguientes pasos para publicar vacantes y encontrar talento tech.
          </p>
        </div>

        <HandleCreateComapanyAccount catalogForm={catalogForm} />

        <div className="text-center mt-5">
          <p className="text-sm lg:text-base text-[#262626]">¿Ya tienes una cuenta? <span className="font-medium  hover:text-[#F2A922] transition"><Link href="/login">Inicia Sesión</Link></span></p>
        </div>
      </div>

    </div>
  )
}