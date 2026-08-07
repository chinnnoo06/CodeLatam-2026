import { ExperienceProjectForm as TExperienceProjectForm } from "@/schemas/user/candidate/workExperience/workExperience.form.schema"
import { input, label } from "@/utils/styles/form"
import { FieldErrors, UseFormRegister } from 'react-hook-form'

type ExperienceProjectFormProps = {
    register: UseFormRegister<TExperienceProjectForm>
    errors: FieldErrors<TExperienceProjectForm>
}

export const ExperienceProjectForm = ({ register, errors }: ExperienceProjectFormProps) => {
    return (
        <div className="space-y-5">
            <div className="form-group">
                <label htmlFor="title" className={label}>Título <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
                <input id='title' {...register("title")} placeholder="Escribe el título del proyecto" className={input} />
                {errors.title && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.title.message}</p>}
            </div>

            <div className="form-group">
                <label htmlFor="description" className={label}>Descripción <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
                <textarea id='description' {...register("description")} placeholder="Describe el proyecto" maxLength={500} className={`${input} resize-none min-h-40 max-h-40`} />
                {errors.description && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.description.message}</p>}
            </div>
        </div>
    )
}
