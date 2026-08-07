import { WorkExperienceForm as TWorkExperienceForm } from "@/schemas/user/candidate/workExperience/workExperience.form.schema"
import { input, label } from "@/utils/styles/form"
import { FieldErrors, UseFormRegister } from 'react-hook-form'

type WorkExperienceFormProps = {
    register: UseFormRegister<TWorkExperienceForm>
    errors: FieldErrors<TWorkExperienceForm>
}

export const WorkExperienceForm = ({ register, errors }: WorkExperienceFormProps) => {
    return (
        <div className="space-y-5">

            <div className="form-group">
                <label htmlFor="companyName" className={label}>Nombre de la Empresa <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
                <input id='companyName' {...register("companyName")} placeholder="Escribe nombre de la empresa" className={input} />
                {errors.companyName && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.companyName.message}</p>}
            </div>

            <div className="form-group">
                <label htmlFor="startDate " className={label}>Fecha de Inicio <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
                <input id="startDate " type="date" {...register("startDate")} className={input} />
                {errors.startDate && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.startDate.message}</p>}
            </div>

            <div className="form-group">
                <label htmlFor="endDate" className={label}>Fecha de Fin</label>
                <span className="font-light text-[#262626]/75 text-xs lg:text-sm">Si aún continua en ese empleo, dejar este campo vacio</span>
                <input id="endDate" type="date" {...register("endDate", {setValueAs: (value) => value === "" ? undefined : value})} className={input} />
                {errors.endDate && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.endDate.message}</p>}
            </div>

        </div>
    )
}
