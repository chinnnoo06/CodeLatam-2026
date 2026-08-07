import { CatalogCandidateFormResponse } from '@/schemas/catalog/catalog.response.schema'
import { useRegisterCandidateFormStore } from '@/stores/registerCandidateFormStore'
import { input, label, select } from '@/utils/styles/form'
import { ChevronDownIcon } from '@heroicons/react/24/solid'

type StepTwoFormProps = {
  universities: CatalogCandidateFormResponse['universities']
  workingMethods: CatalogCandidateFormResponse['workingMethods'],
  workdayTypes: CatalogCandidateFormResponse['workdayTypes']
}

export const StepTwoForm = ({ universities, workingMethods, workdayTypes }: StepTwoFormProps) => {
  const draftCandidate = useRegisterCandidateFormStore(store => store.draftCandidate)
  const setFieldCandidate = useRegisterCandidateFormStore(store => store.setFieldCandidate)
  const errorsCandidate = useRegisterCandidateFormStore(store => store.errorsCandidate)

  const showTimeField = draftCandidate.universityId !== 55

  return (
    <form className='space-y-5'>
      <div className="form-group">
        <label htmlFor="universityId" className={label}>Universidad donde estudiaste o donde sigues estudiando <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
        <div className="relative">
          <select name="universityId" id="universityId" value={draftCandidate.universityId ?? ""} className={select} onChange={(e) => {
            const value = Number(e.target.value); // convertimos a number
            setFieldCandidate("universityId", value);

            // Si selecciona la universidad 55, borramos el tiempo restante
            if (value === 55) {
              setFieldCandidate("timeToCompleteStudies", undefined);
            }
          }}>
            <option value="">Seleccione</option>

            {universities.map((university) => (
              <option key={university.id} value={university.id}>
                {university.name}
              </option>
            ))}

          </select>

          <ChevronDownIcon
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 lg:w-5 lg:h-5 text-[#262626]"
          />
        </div>
        {errorsCandidate.universityId && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsCandidate.universityId}</p>}
      </div>

      {showTimeField && (
        <div className="form-group">
          <label htmlFor="timeToCompleteStudies" className={label}>Tiempo restante (aproximado) para terminar la universidad <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
          <div className="relative">
            <select name="timeToCompleteStudies" id="timeToCompleteStudies" value={draftCandidate.timeToCompleteStudies ?? ""} className={select} onChange={(e) => { setFieldCandidate("timeToCompleteStudies", e.target.value) }}>
              <option value="">Seleccione</option>
              <option value="6 MESES">6 meses</option>
              <option value="1 AÑO">1 año</option>
              <option value="2 AÑOS">2 años</option>
              <option value="MAS DE 2 AÑOS">Más de 2 años</option>
              <option value="GRADUADO">Graduado</option>
            </select>

            <ChevronDownIcon
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 lg:w-5 lg:h-5 text-[#262626]"
            />
          </div>
          {errorsCandidate.timeToCompleteStudies && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsCandidate.timeToCompleteStudies}</p>}
        </div>
      )}

      <div className="form-group">
        <label htmlFor="workingMethodId" className={label}>Modalidad de trabajo preferida <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
        <div className="relative">

          <select name="workingMethodId" id="workingMethodId" value={draftCandidate.workingMethodId ?? ""} className={select} onChange={(e) => { setFieldCandidate("workingMethodId", Number(e.target.value)) }}>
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
        {errorsCandidate.workingMethodId && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsCandidate.workingMethodId}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="workdayTypeId" className={label}>Tipo de jornada laboral preferida <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
        <div className="relative">

          <select name="workdayTypeId" id="workdayTypeId" value={draftCandidate.workdayTypeId ?? ""} className={select} onChange={(e) => { setFieldCandidate("workdayTypeId", Number(e.target.value)) }}>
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
        {errorsCandidate.workingMethodId && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsCandidate.workingMethodId}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="cv" className={label}>Curriculum</label>
        <input name="cv" type="file" id="cv" accept=".pdf"
          onChange={e => {
            const file = e.target.files?.[0] ?? null
            setFieldCandidate("cv", file)
          }}
          className={input}
        />

        {draftCandidate.cv instanceof File && (
          <p className="text-sm text-gray-700 mt-1">Archivo seleccionado: {draftCandidate.cv.name}</p>
        )}

        {errorsCandidate.cv && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsCandidate.cv}</p>}
      </div>

    </form>
  )
}
