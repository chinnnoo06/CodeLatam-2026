import { usePasswordVisibility } from "@/hooks/form/usePasswordVisibility"
import { CatalogCandidateFormResponse } from "@/schemas/catalog/catalog.response.schema"
import { useRegisterCandidateFormStore } from "@/stores/registerCandidateFormStore"
import { input, label, select } from "@/utils/styles/form"
import { EyeIcon, EyeSlashIcon } from "@heroicons/react/24/outline"
import { ChevronDownIcon } from "@heroicons/react/24/solid"

type StepOneFormProps = {
  sexes: CatalogCandidateFormResponse['sexes']
  states: CatalogCandidateFormResponse['states']
}

export const StepOneForm = ({ sexes, states }: StepOneFormProps) => {
  const draftCandidate = useRegisterCandidateFormStore(store => store.draftCandidate)
  const setFieldCandidate = useRegisterCandidateFormStore(store => store.setFieldCandidate)
  const errorsCandidate = useRegisterCandidateFormStore(store => store.errorsCandidate)
  const { showPassword, showConfirmPassword, handlePasswordVisibility, handleConfirmPasswordVisibility, inputTypePassword, inputTypeConfirmPassword } = usePasswordVisibility()

  return (
    <form className='space-y-5'>
      <div className="form-group">
        <label htmlFor="name" className={label}>Nombre <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
        <input name="name" type="text" id="name" placeholder="Escribe tu nombre(s)" maxLength={100} value={draftCandidate.name ?? ""} onChange={e => setFieldCandidate("name", e.target.value)} className={input} />
        {errorsCandidate.name && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsCandidate.name}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="surname" className={label}>Apellido <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
        <input name="surname" type="text" id="surname" placeholder="Escribe tus apellidos" maxLength={100} value={draftCandidate.surname ?? ""} onChange={e => setFieldCandidate("surname", e.target.value)} className={input} />
        {errorsCandidate.surname && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsCandidate.surname}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="userName" className={label}>Nombre de Usuario <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
        <input name="userName" type="text" id="userName" placeholder="Escribe tu nombre de usuario" maxLength={25} value={draftCandidate.userName ?? ""} onChange={e => setFieldCandidate("userName", e.target.value)} className={input} />
        {errorsCandidate.userName && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsCandidate.userName}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="aboutMe" className={label}>Sobre mi <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
        <textarea name="aboutMe" id="aboutMe" placeholder="Cuentanos sobre ti" maxLength={500} value={draftCandidate.aboutMe ?? ""} onChange={e => setFieldCandidate("aboutMe", e.target.value)} className={`${input} resize-none min-h-40 max-h-40`} />
        {errorsCandidate.aboutMe && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsCandidate.aboutMe}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="email" className={label}>Correo Electrónico <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
        <input name="email" type="email" id="email" placeholder="correo@ejemplo.com" maxLength={100} value={draftCandidate.email ?? ""} onChange={e => setFieldCandidate("email", e.target.value)} className={input} />
        {errorsCandidate.email && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsCandidate.email}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="password" className={label}>Contraseña <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
        <div className="relative">
          <input name="password" type={inputTypePassword} id="password" placeholder="Ingrese su contraseña" maxLength={100} value={draftCandidate.password ?? ""} onChange={e => setFieldCandidate("password", e.target.value)} className={input} />
          <span className="absolute top-1/2 right-3 -translate-1/2 text-[#001F3F] hover:text-[#001F3F]/80" onClick={handlePasswordVisibility}>
            {showPassword ? (
              <EyeSlashIcon className="w-4 h-4 lg:w-5 lg:h-5" />
            ) : (
              <EyeIcon className="w-4 h-4 lg:w-5 lg:h-5" />
            )}
          </span>
        </div>

        {errorsCandidate.password && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsCandidate.password}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="confirmPassword" className={label}>Confirmar contraseña <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
        <div className="relative">
          <input name="confirmPassword" type={inputTypeConfirmPassword} id="confirmPassword" placeholder="Confirme su contraseña" maxLength={100} value={draftCandidate.confirmPassword ?? ""} onChange={e => setFieldCandidate("confirmPassword", e.target.value)} className={input} />
          <span className="absolute top-1/2 right-3 -translate-1/2 text-[#001F3F] hover:text-[#001F3F]/80" onClick={handleConfirmPasswordVisibility}>
            {showConfirmPassword ? (
              <EyeSlashIcon className="w-4 h-4 lg:w-5 lg:h-5" />
            ) : (
              <EyeIcon className="w-4 h-4 lg:w-5 lg:h-5" />
            )}
          </span>
        </div>
        {errorsCandidate.confirmPassword && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsCandidate.confirmPassword}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="dateOfBirth" className={label}>Fecha de nacimiento <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
        <input name="dateOfBirth" type="date" id="dateOfBirth" value={draftCandidate.dateOfBirth ?? ""} onChange={e => setFieldCandidate("dateOfBirth", e.target.value)} className={input} />
        {errorsCandidate.dateOfBirth && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsCandidate.dateOfBirth}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="stateId" className={label}>Estado <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
        <div className="relative">

          <select name="stateId" id="stateId" value={draftCandidate.stateId ?? ""} className={select} onChange={(e) => { setFieldCandidate("stateId", Number(e.target.value)) }}>
            <option value="">Seleccione</option>

            {states.map((state) => (
              <option key={state.id} value={state.id}>
                {state.name}
              </option>
            ))}

          </select>

          <ChevronDownIcon
            className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 lg:w-5 lg:h-5 text-[#262626]"
          />
        </div>
        {errorsCandidate.stateId && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsCandidate.stateId}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="address" className={label}>Dirección <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
        <input name="address" type="text" id="address" placeholder="Escribe tu dirección" maxLength={150} value={draftCandidate.address ?? ""} onChange={e => setFieldCandidate("address", e.target.value)} className={input} />
        {errorsCandidate.address && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsCandidate.address}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="sexId" className={label}>Sexo <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
        <div className="relative">
          <select name="sexId" id="sexId" value={draftCandidate.sexId ?? ""} className={select} onChange={(e) => { setFieldCandidate("sexId", Number(e.target.value)) }}>
            <option value="">Seleccione</option>

            {sexes.map((sex) => (
              <option key={sex.id} value={sex.id}>
                {sex.name}
              </option>
            ))}
          </select>
          <ChevronDownIcon
            className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 lg:w-5 lg:h-5 text-[#262626]"
          />
        </div>

        {errorsCandidate.sexId && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsCandidate.sexId}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="githubUrl" className={label}>GitHub</label>
        <input name="githubUrl" type="text" id="githubUrl" placeholder="https://github.com/usuario" maxLength={255} className={input} value={draftCandidate.githubUrl ?? ""} onChange={e => setFieldCandidate("githubUrl", e.target.value)} />
        {errorsCandidate.githubUrl && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsCandidate.githubUrl}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="portfolioUrl" className={label}>Portafolio</label>
        <input name="portfolioUrl" type="text" id="portfolioUrl" placeholder="https://miportafolio.com" maxLength={255} className={input} value={draftCandidate.portfolioUrl ?? ""} onChange={e => setFieldCandidate("portfolioUrl", e.target.value)} />
        {errorsCandidate.portfolioUrl && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsCandidate.portfolioUrl}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="profilePhoto" className={label}>Foto de perfil</label>
        <input name="profilePhoto" type="file" id="profilePhoto" accept=".jpg, .jpeg, .webp"
          onChange={e => {
            const file = e.target.files?.[0]
            setFieldCandidate("profilePhoto", file)
          }}
          className={input}
        />

        {draftCandidate.profilePhoto instanceof File && <p className="text-sm text-gray-700 mt-1">Archivo seleccionado: {draftCandidate.profilePhoto.name}</p>}
      </div>
    </form>
  )
}