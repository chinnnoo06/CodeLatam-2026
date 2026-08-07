import { CatalogVacancyFormResponse } from '@/schemas/catalog/catalog.response.schema'
import { useAddVacancyFormStore } from '@/stores/addVacancyFormStore'
import { input, label, select } from '@/utils/styles/form'
import { ChevronDownIcon } from '@heroicons/react/24/outline'

type StepOneFormProps = {
  states: CatalogVacancyFormResponse['states']
  workingMethods: CatalogVacancyFormResponse['workingMethods'],
  workdayTypes: CatalogVacancyFormResponse['workdayTypes']
}

export const StepOneForm = ({ states, workingMethods, workdayTypes }: StepOneFormProps) => {
  const draftVacancy = useAddVacancyFormStore(store => store.draftVacancy)
  const setFieldVacancy = useAddVacancyFormStore(store => store.setFieldVacancy)
  const errorsVacancy = useAddVacancyFormStore(store => store.errorsVacancy)

  return (
    <form className='space-y-5  '>
      <div className="form-group">
        <label htmlFor="title" className={label}>Título <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
        <input name="title" type="text" id="title" placeholder="Escribe el título de la vacante" maxLength={100} value={draftVacancy.title ?? ""} onChange={e => setFieldVacancy("title", e.target.value)} className={input} />
        {errorsVacancy.title && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsVacancy.title}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="description" className={label}>Descripción <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
        <textarea name="description" id="description" placeholder="Escribe la descripción de la vacante" maxLength={2000} value={draftVacancy.description ?? ""} onChange={e => setFieldVacancy("description", e.target.value)} className={`${input} resize-none min-h-40 max-h-40`} />
        {errorsVacancy.description && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsVacancy.description}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="workingMethodId" className={label}>Modalidad de trabajo requerida <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
        <div className="relative">

          <select name="workingMethodId" id="workingMethodId" value={draftVacancy.workingMethodId ?? ""} className={select} onChange={(e) => { setFieldVacancy("workingMethodId", Number(e.target.value)) }}>
            <option value="">Seleccione</option>

            {workingMethods.map((workingMethod) => (
              <option key={workingMethod.id} value={workingMethod.id}>
                {workingMethod.name}
              </option>
            ))}

          </select>

          <ChevronDownIcon
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 lg:w-5 lg:h-5 text-[#262626]"
          />
        </div>
        {errorsVacancy.workingMethodId && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsVacancy.workingMethodId}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="workdayTypeId" className={label}>Tipo de jornada laboral requerida <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
        <div className="relative">

          <select name="workdayTypeId" id="workdayTypeId" value={draftVacancy.workdayTypeId ?? ""} className={select} onChange={(e) => { setFieldVacancy("workdayTypeId", Number(e.target.value)) }}>
            <option value="">Seleccione</option>

            {workdayTypes.map((workdayType) => (
              <option key={workdayType.id} value={workdayType.id}>
                {workdayType.name}
              </option>
            ))}

          </select>

          <ChevronDownIcon
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 lg:w-5 lg:h-5 text-[#262626]"
          />
        </div>
        {errorsVacancy.workingMethodId && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsVacancy.workingMethodId}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="stateId" className={label}>Estado <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
        <div className="relative">

          <select name="stateId" id="stateId" value={draftVacancy.stateId ?? ""} className={select} onChange={(e) => { setFieldVacancy("stateId", Number(e.target.value)) }}>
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
        {errorsVacancy.stateId && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsVacancy.stateId}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="address" className={label}>Dirección <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
        <input name="address" type="text" id="address" placeholder="Escribe la dirección del empleo" maxLength={150} value={draftVacancy.address ?? ""} onChange={e => setFieldVacancy("address", e.target.value)} className={input} />
        {errorsVacancy.address && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsVacancy.address}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="limitDate" className={label}>Fecha Límite <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
        <input name="limitDate" type="date" id="limitDate" value={draftVacancy.limitDate ?? ""} onChange={e => setFieldVacancy("limitDate", e.target.value)} className={input} />
        {errorsVacancy.limitDate && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsVacancy.limitDate}</p>}
      </div>

    </form>
  )
}
