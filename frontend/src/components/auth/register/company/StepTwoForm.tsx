import { useRegisterCompanyFormStore } from '@/stores/registerCompanyFormStore'
import { input, label } from '@/utils/styles/form'

export const StepTwoForm = () => {
    const draftCompany = useRegisterCompanyFormStore(store => store.draftCompany)
    const setFieldCompany = useRegisterCompanyFormStore(store => store.setFieldCompany)
    const errorsCompany = useRegisterCompanyFormStore(store => store.errorsCompany)

    return (
        <form className='space-y-5'>

            <div className="text-center">
                <p className="text-sm lg:text-base">
                    Por motivos de seguridad y para garantizar la veracidad de la información en la plataforma, se requiere un RFC válido para verificar la autenticidad de la empresa registrada. Este RFC será utilizado únicamente para comprobar que existe y coincide con los datos proporcionados de la empresa. La verificación se realizará manualmente a través de la plataforma del SAT.
                    Puede consultar más detalles en el siguiente enlace:&nbsp;
                    <a
                        className='font-semibold hover:text-[#F2A922] transition-colors duration-200'
                        href="https://www.sat.gob.mx/aplicacion/operacion/29073/verifica-si-estas-registrado-en-el-rfc"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Verifica tu RFC en el SAT
                    </a>.
                </p>
            </div>

            <div className="form-group">
                <label htmlFor="rfc" className={label}>RFC <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
                <input name="rfc" type="text" id="rfc" placeholder="Escriba el RFC" value={draftCompany.rfc ?? ""} onChange={e => setFieldCompany("rfc", e.target.value)} className={input} />
                {errorsCompany.rfc && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsCompany.rfc}</p>}
            </div>

            <div className="form-group">
                <label htmlFor="proofOfTaxStatus" className={label}>Constancia de situación fiscal <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
                <input name="proofOfTaxStatus" type="file" id="proofOfTaxStatus" accept=".pdf"
                    onChange={e => {
                        const file = e.target.files?.[0] ?? null
                        setFieldCompany("proofOfTaxStatus", file)
                    }}
                    className={input}
                />

                {draftCompany.proofOfTaxStatus instanceof File && (
                    <p className="text-sm text-gray-700 mt-1">Archivo seleccionado: {draftCompany.proofOfTaxStatus.name}</p>
                )}

                {errorsCompany.proofOfTaxStatus && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsCompany.proofOfTaxStatus}</p>}
            </div>

        </form>
    )
}
