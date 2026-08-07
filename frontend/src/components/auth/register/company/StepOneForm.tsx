import { usePasswordVisibility } from "@/hooks/form/usePasswordVisibility"
import { CatalogCompanyFormResponse } from "@/schemas/catalog/catalog.response.schema"
import { useRegisterCompanyFormStore } from "@/stores/registerCompanyFormStore"
import { input, label, select } from "@/utils/styles/form"
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline"
import { ChevronDownIcon } from "@heroicons/react/24/solid"

type StepOneFormProps = {
  sectors: CatalogCompanyFormResponse['sectors']
  companySizes: CatalogCompanyFormResponse['companySizes']
}

export const StepOneForm = ({ sectors, companySizes }: StepOneFormProps) => {
  const draftCompany = useRegisterCompanyFormStore(store => store.draftCompany)
  const setFieldCompany = useRegisterCompanyFormStore(store => store.setFieldCompany)
  const errorsCompany = useRegisterCompanyFormStore(store => store.errorsCompany)

  const { showPassword, showConfirmPassword, handlePasswordVisibility, handleConfirmPasswordVisibility, inputTypePassword, inputTypeConfirmPassword } = usePasswordVisibility()

  return (
    <form className='space-y-5'>
      <div className="form-group">
        <label htmlFor="name" className={label}>Nombre <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
        <input name="name" type="text" id="name" placeholder="Escribe el nombre de la empresa" maxLength={100} value={draftCompany.name ?? ""} onChange={e => setFieldCompany("name", e.target.value)} className={input} />
        {errorsCompany.name && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsCompany.name}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="userName" className={label}>Nombre de Usuario <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
        <input name="userName" type="text" id="userName" placeholder="Escribe tu nombre de usuario" maxLength={25} value={draftCompany.userName ?? ""} onChange={e => setFieldCompany("userName", e.target.value)} className={input} />
        {errorsCompany.userName && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsCompany.userName}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="description" className={label}>Descripción <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
        <textarea name="description" id="description" placeholder="Escribe la descripción de la empresa" maxLength={500} value={draftCompany.description ?? ""} onChange={e => setFieldCompany("description", e.target.value)} className={`${input} resize-none min-h-40 max-h-40`} />
        {errorsCompany.description && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsCompany.description}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="email" className={label}>Correo Electrónico <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
        <input name="email" type="email" id="email" placeholder="correo@ejemplo.com" maxLength={100} value={draftCompany.email ?? ""} onChange={e => setFieldCompany("email", e.target.value)} className={input} />
        {errorsCompany.email && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsCompany.email}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="password" className={label}>Contraseña <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
        <div className="relative">
          <input name="password" type={inputTypePassword} id="password" placeholder="Ingrese su contraseña" maxLength={100} value={draftCompany.password ?? ""} onChange={e => setFieldCompany("password", e.target.value)} className={input} />
          <span className="absolute top-1/2 right-3 -translate-1/2 text-[#001F3F] hover:text-[#001F3F]/80" onClick={handlePasswordVisibility}>
            {showPassword ? (
              <EyeSlashIcon className="w-4 h-4 lg:w-5 lg:h-5" />
            ) : (
              <EyeIcon className="w-4 h-4 lg:w-5 lg:h-5" />
            )}
          </span>
        </div>

        {errorsCompany.password && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsCompany.password}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="confirmPassword" className={label}>Confirmar contraseña <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
        <div className="relative">
          <input name="confirmPassword" type={inputTypeConfirmPassword} id="confirmPassword" placeholder="Confirme su contraseña" maxLength={100} value={draftCompany.confirmPassword ?? ""} onChange={e => setFieldCompany("confirmPassword", e.target.value)} className={input} />
          <span className="absolute top-1/2 right-3 -translate-1/2 text-[#001F3F] hover:text-[#001F3F]/80" onClick={handleConfirmPasswordVisibility}>
            {showConfirmPassword ? (
              <EyeSlashIcon className="w-4 h-4 lg:w-5 lg:h-5" />
            ) : (
              <EyeIcon className="w-4 h-4 lg:w-5 lg:h-5" />
            )}
          </span>
        </div>
        {errorsCompany.confirmPassword && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsCompany.confirmPassword}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="creationDate" className={label}>Fecha de creación <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
        <input name="creationDate" type="date" id="creationDate" value={draftCompany.creationDate ?? ""} onChange={e => setFieldCompany("creationDate", e.target.value)} className={input} />
        {errorsCompany.creationDate && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsCompany.creationDate}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="sectorId" className={label}>Sector <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
        <div className="relative">

          <select name="sectorId" id="sectorId" value={draftCompany.sectorId ?? ""} className={select} onChange={(e) => { setFieldCompany("sectorId", Number(e.target.value)) }}>
            <option value="">Seleccione</option>

            {sectors.map((sector) => (
              <option key={sector.id} value={sector.id}>
                {sector.name}
              </option>
            ))}

          </select>

          <ChevronDownIcon
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 lg:w-5 lg:h-5 text-[#262626]"
          />
        </div>
        {errorsCompany.sectorId && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsCompany.sectorId}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="companySizeId" className={label}>Tamaño de empresa <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
        <div className="relative">

          <select name="companySizeId" id="companySizeId" value={draftCompany.companySizeId ?? ""} className={select} onChange={(e) => { setFieldCompany("companySizeId", Number(e.target.value)) }}>
            <option value="">Seleccione</option>

            {companySizes.map((companySize) => (
              <option key={companySize.id} value={companySize.id}>
                {companySize.name} - {companySize.quantity}
              </option>
            ))}
          </select>

          <ChevronDownIcon
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 lg:w-5 lg:h-5 text-[#262626]"
          />
        </div>
        {errorsCompany.companySizeId && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsCompany.companySizeId}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="webSiteUrl" className={label}>Sitio web</label>
        <input name="webSiteUrl" type="text" id="webSiteUrl" placeholder="https://misitio.com" maxLength={255} className={input} value={draftCompany.webSiteUrl ?? ""} onChange={e => setFieldCompany("webSiteUrl", e.target.value)} />
        {draftCompany.webSiteUrl && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsCompany.webSiteUrl}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="profilePhoto" className={label}>Foto de perfil</label>
        <input name="profilePhoto" type="file" id="profilePhoto" accept=".jpg, .jpeg, .webp"
          onChange={e => {
            const file = e.target.files?.[0]
            setFieldCompany("profilePhoto", file)
          }}
          className={input}
        />

        {draftCompany.profilePhoto instanceof File && (
          <p className="text-sm text-gray-700 mt-1">Archivo seleccionado: {draftCompany.profilePhoto.name}</p>
        )}
      </div>
    </form>
  )
}