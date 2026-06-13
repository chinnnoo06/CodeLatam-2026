"use client"

import { updateCandidateProfile } from '@/actions/candidate/update-candidate-profile.action'
import { primaryButton } from '@/utils/styles/button'
import { input, label, select } from '@/utils/styles/form'
import { toast } from 'react-toastify'
import { formatDate } from '@/utils/format'
import { useForm } from 'react-hook-form'
import { zodResolver } from "@hookform/resolvers/zod"
import { ChevronDownIcon } from '@heroicons/react/24/outline'
import { useFormStatus } from '@/hooks/form/useFormStatus'
import { UpdateCandidateForm, UpdateCandidateFormSchema } from '@/schemas/candidate/candidate.form.schema'
import { EditProfileProps } from '../types/candidate.type'

export const CandidateUpdatePersonalInfoForm = ({ profile, catalogs }: EditProfileProps) => {
    const initialValues: UpdateCandidateForm = {
        name: profile.name,
        surname: profile.surname,
        aboutMe: profile.aboutMe,
        dateOfBirth: formatDate(profile.dateOfBirth),
        stateId: profile.stateId,
        address: profile.address,
        sexId: profile.sexId,
        universityId: profile.universityId,
        timeToCompleteStudies: profile.timeToCompleteStudies ?? undefined,
        workingMethodId: profile.workingMethodId,
        workdayTypeId: profile.workdayTypeId,
        githubUrl: profile.githubUrl ?? undefined,
        portfolioUrl: profile.portfolioUrl ?? undefined
    }

    const { register, handleSubmit, watch, formState: { errors } } = useForm({
        resolver: zodResolver(UpdateCandidateFormSchema),
        defaultValues: initialValues,
        shouldUnregister: true
    })

    const { loading, startLoading, stopLoading } = useFormStatus()

    const universityId = watch("universityId")
    const showTimeField = universityId !== 55

    const onSubmit = async (data: UpdateCandidateForm) => {
        startLoading()
        const res = await updateCandidateProfile(data)
        stopLoading()

        if (res.error) toast.error(res.error)

        if (res.success) {
            toast.success(res.success, { className: "toast-success" })

        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

            <div className="space-y-5">

                <div className="form-group">
                    <label htmlFor="name" className={label}>Nombre <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
                    <input id='name' {...register("name")} placeholder="Escribe tu nombre(s)" maxLength={100} className={input} />
                    {errors.name && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.name.message}</p>}
                </div>

                <div className="form-group">
                    <label htmlFor="surname" className={label}>Apellido <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
                    <input id='surname' {...register("surname")} placeholder="Escribe tus apellidos" maxLength={100} className={input} />
                    {errors.surname && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.surname.message}</p>}
                </div>

                <div className="form-group">
                    <label htmlFor="aboutMe" className={label}>Sobre mi <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
                    <textarea id='aboutMe' {...register("aboutMe")} placeholder="Cuentanos sobre ti" maxLength={500} className={`${input} resize-none min-h-40 max-h-40`} />
                    {errors.aboutMe && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.aboutMe.message}</p>}
                </div>

                <div className="form-group">
                    <label htmlFor="dateOfBirth" className={label}>Fecha de nacimiento <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
                    <input id="dateOfBirth" type="date" {...register("dateOfBirth")} className={input} />
                    {errors.dateOfBirth && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.dateOfBirth.message}</p>}
                </div>

                <div className="form-group">
                    <label htmlFor="stateId" className={label}>Estado <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
                    <div className='relative'>
                        <select id='stateId' {...register("stateId", { valueAsNumber: true })} className={select} >
                            <option value="">Seleccione</option>
                            {catalogs.states.map(s => (
                                <option key={s.id} value={s.id}>{s.name}</option>
                            ))}
                        </select>
                        <ChevronDownIcon
                            className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 lg:w-5 lg:h-5 text-[#262626]"
                        />
                    </div>

                    {errors.stateId && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.stateId.message}</p>}
                </div>

                <div className="form-group">
                    <label htmlFor="address" className={label}>Dirección <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
                    <input id="address" {...register("address")} placeholder="Escribe tu dirección" maxLength={150} className={input} />
                    {errors.address && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.address.message}</p>}
                </div>

                <div className="form-group">
                    <label htmlFor="sexId" className={label}>Sexo <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
                    <div className='relative'>
                        <select id="sexId" {...register("sexId", { valueAsNumber: true })} className={select}>
                            <option value="">Seleccione</option>
                            {catalogs.sexes.map(s => (
                                <option key={s.id} value={s.id}>{s.name}</option>
                            ))}
                        </select>
                        <ChevronDownIcon
                            className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 lg:w-5 lg:h-5 text-[#262626]"
                        />
                    </div>
                    {errors.sexId && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.sexId.message}</p>}
                </div>

                <div className="form-group">
                    <label htmlFor="universityId" className={label}>Universidad donde estudiaste o donde sigues estudiando <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
                    <div className='relative'>
                        <select id='universityId' {...register("universityId", { valueAsNumber: true })} className={select}>
                            <option value="">Seleccione</option>
                            {catalogs.universities.map(u => (
                                <option key={u.id} value={u.id}>{u.name}</option>
                            ))}
                        </select>
                        <ChevronDownIcon
                            className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 lg:w-5 lg:h-5 text-[#262626]"
                        />
                    </div>

                    {errors.universityId && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.universityId.message}</p>}
                </div>

                {showTimeField && (
                    <div className="form-group">
                        <label htmlFor="timeToCompleteStudies" className={label}>Tiempo restante (aproximado) para terminar la universidad <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
                        <div className='relative'>
                            <select id='timeToCompleteStudies' {...register("timeToCompleteStudies")} className={select}>
                                <option value="">Seleccione</option>
                                <option value="6 MESES">6 meses</option>
                                <option value="1 AÑO">1 año</option>
                                <option value="2 AÑOS">2 años</option>
                                <option value="MAS DE 2 AÑOS">Más de 2 años</option>
                                <option value="GRADUADO">Graduado</option>
                            </select>

                            <ChevronDownIcon
                                className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 lg:w-5 lg:h-5 text-[#262626]"
                            />
                        </div>

                        {errors.timeToCompleteStudies && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.timeToCompleteStudies.message}</p>}
                    </div>
                )}

                <div className="form-group">
                    <label htmlFor="workingMethodId" className={label}>Modalidad de trabajo preferida <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
                    <div className='relative'>
                        <select id='workingMethodId' {...register("workingMethodId", { valueAsNumber: true })} className={select}>
                            <option value="">Seleccione</option>
                            {catalogs.workingMethods.map(w => (
                                <option key={w.id} value={w.id}>{w.name}</option>
                            ))}
                        </select>
                        <ChevronDownIcon
                            className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 lg:w-5 lg:h-5 text-[#262626]"
                        />
                    </div>

                    {errors.workdayTypeId && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.workdayTypeId.message}</p>}
                </div>



                <div className="form-group">
                    <label htmlFor="workdayTypeId" className={label}>Tipo de jornada laboral preferida <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
                    <div className='relative'>
                        <select id='workdayTypeId' {...register("workdayTypeId", { valueAsNumber: true })} className={select}>
                            <option value="">Seleccione</option>
                            {catalogs.workdayTypes.map(w => (
                                <option key={w.id} value={w.id}>{w.name}</option>
                            ))}
                        </select>
                        <ChevronDownIcon
                            className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 lg:w-5 lg:h-5 text-[#262626]"
                        />
                    </div>

                    {errors.workingMethodId && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.workingMethodId.message}</p>}
                </div>

                <div className="form-group">
                    <label htmlFor="githubUrl" className={label}>GitHub</label>
                    <input id='githubUrl' {...register("githubUrl")} placeholder="https://github.com/usuario" maxLength={255} className={input} />
                    {errors.githubUrl && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.githubUrl.message}</p>}
                </div>

                <div className="form-group">
                    <label htmlFor="portfolioUrl" className={label}>Portafolio</label>
                    <input id='portfolioUrl' {...register("portfolioUrl")} placeholder="https://miportafolio.com" maxLength={255} className={input} />
                    {errors.portfolioUrl && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.portfolioUrl.message}</p>}
                </div>

            </div>

            <div className="flex justify-center">
                <button className={primaryButton} type="submit" disabled={loading}>
                    {loading ? 'Cargando...' : 'Actualizar'}
                </button>
            </div>

        </form>
    )
}