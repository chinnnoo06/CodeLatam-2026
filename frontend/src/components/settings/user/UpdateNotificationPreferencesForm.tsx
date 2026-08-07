"use client"

import { useUpdateNotificationPreferences } from '@/hooks/social/notification/useUpdateNotificationPreferences'
import { NonAdminUserRole } from '@/schemas/enums.schema'
import { NotificationPreferencesFormValues, notificationPreferencesFormSchemaByRole, UpdateNotificationPreferencesForm as NotificationPreferences } from '@/schemas/social/notification/notification.form.schema'
import { primaryButton } from '@/utils/styles/button'
import { label } from '@/utils/styles/form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { Resolver, useForm } from 'react-hook-form'
import { toast } from 'react-toastify'

type UpdateNotificationPreferencesFormProps = {
    role: NonAdminUserRole
    preferences: NotificationPreferences
}

export const UpdateNotificationPreferencesForm = ({ role, preferences }: UpdateNotificationPreferencesFormProps) => {

    const { register, handleSubmit, formState: { errors } } = useForm<NotificationPreferencesFormValues>({
        resolver: zodResolver(notificationPreferencesFormSchemaByRole[role]) as Resolver<NotificationPreferencesFormValues>,
        defaultValues: preferences,
    })

    const { handleUpdateNotificationPreferences, loading, error, success } = useUpdateNotificationPreferences({ role })

    useEffect(() => {
        if (error) toast.error(error)

        if (success) toast.success(success, { className: "toast-success" })
    }, [error, success])

    return (
        <form className='space-y-5' noValidate onSubmit={handleSubmit(handleUpdateNotificationPreferences)}>
            <div className="space-y-5">

                {role === "candidate" && (
                    <>
                        <div className="form-group p-5 rounded-lg border border-[#262626]/25 hover:border-[#F2A922]/80 transition-colors duration-300">
                            <div className="flex justify-between items-center gap-5">
                                <div className="flex flex-col">
                                    <span className={`${label} mb-0`}>Cambios en mis postulaciones</span>
                                    <span className="text-xs lg:text-sm text-[#262626]/75">Recibe un correo cuando una empresa actualice el estado de tu postulación.</span>
                                </div>

                                <label className="relative inline-flex items-center cursor-pointer group shrink-0">
                                    <input type="checkbox" {...register("emailOnApplicationStatusChange")} className="sr-only peer" />
                                    <div className="w-11 h-5 bg-gray-300 rounded-full peer-checked:bg-[#262626]
                                        group-hover:bg-[#262626] transition-colors duration-300">
                                    </div>
                                    <div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full
                                        transition-transform duration-300
                                        peer-checked:translate-x-5">
                                    </div>
                                </label>
                            </div>

                            {errors.emailOnApplicationStatusChange && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.emailOnApplicationStatusChange.message}</p>}
                        </div>

                        <div className="form-group p-5 rounded-lg border border-[#262626]/25 hover:border-[#F2A922]/80 transition-colors duration-300">
                            <div className="flex justify-between items-center gap-5">
                                <div className="flex flex-col">
                                    <span className={`${label} mb-0`}>Vacantes de empresas que sigues</span>
                                    <span className="text-xs lg:text-sm text-[#262626]/75">Recibe un correo cuando una empresa que sigues publique una vacante nueva.</span>
                                </div>

                                <label className="relative inline-flex items-center cursor-pointer group shrink-0">
                                    <input type="checkbox" {...register("emailOnNewVacancyFromFollowedCompany")} className="sr-only peer" />
                                    <div className="w-11 h-5 bg-gray-300 rounded-full peer-checked:bg-[#262626]
                                        group-hover:bg-[#262626] transition-colors duration-300">
                                    </div>
                                    <div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full
                                        transition-transform duration-300
                                        peer-checked:translate-x-5">
                                    </div>
                                </label>
                            </div>

                            {errors.emailOnNewVacancyFromFollowedCompany && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.emailOnNewVacancyFromFollowedCompany.message}</p>}
                        </div>
                    </>
                )}

                {role === "company" && (
                    <div className="form-group p-5 rounded-lg border border-[#262626]/25 hover:border-[#F2A922]/80 transition-colors duration-300">
                        <div className="flex justify-between items-center gap-5">
                            <div className="flex flex-col">
                                <span className={`${label} mb-0`}>Nuevas postulaciones</span>
                                <span className="text-xs lg:text-sm text-[#262626]/75">Recibe un correo cuando un candidato se postule a una de tus vacantes.</span>
                            </div>

                            <label className="relative inline-flex items-center cursor-pointer group shrink-0">
                                <input type="checkbox" {...register("emailOnNewApplication")} className="sr-only peer" />
                                <div className="w-11 h-5 bg-gray-300 rounded-full peer-checked:bg-[#262626]
                                    group-hover:bg-[#262626] transition-colors duration-300">
                                </div>
                                <div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full
                                    transition-transform duration-300
                                    peer-checked:translate-x-5">
                                </div>
                            </label>
                        </div>

                        {errors.emailOnNewApplication && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.emailOnNewApplication.message}</p>}
                    </div>
                )}

                <div className="form-group p-5 rounded-lg border border-[#262626]/25 hover:border-[#F2A922]/80 transition-colors duration-300">
                    <div className="flex justify-between items-center gap-5 py-1">
                        <div className="flex flex-col">
                            <span className={`${label} mb-0`}>Mensajes de una postulación</span>
                            <span className="text-xs lg:text-sm text-[#262626]/75">
                                {role === "candidate"
                                    ? "Recibe un correo cuando una empresa te escriba en el chat de una postulación."
                                    : "Recibe un correo cuando un candidato te escriba en el chat de una postulación."}
                            </span>
                        </div>

                        <label className="relative inline-flex items-center cursor-pointer group shrink-0">
                            <input type="checkbox" {...register("emailOnNewApplicationMessage")} className="sr-only peer" />
                            <div className="w-11 h-5 bg-gray-300 rounded-full peer-checked:bg-[#262626]
                                group-hover:bg-[#262626] transition-colors duration-300">
                            </div>
                            <div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full
                                transition-transform duration-300
                                peer-checked:translate-x-5">
                            </div>
                        </label>
                    </div>

                    {errors.emailOnNewApplicationMessage && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.emailOnNewApplicationMessage.message}</p>}
                </div>

                <div className="form-group p-5 rounded-lg border border-[#262626]/25 hover:border-[#F2A922]/80 transition-colors duration-300">
                    <div className="flex justify-between items-center gap-5 py-1">
                        <div className="flex flex-col">
                            <span className={`${label} mb-0`}>Mensajes nuevos</span>
                            <span className="text-xs lg:text-sm text-[#262626]/75">Recibe un correo cuando alguien te escriba por chat.</span>
                        </div>

                        <label className="relative inline-flex items-center cursor-pointer group shrink-0">
                            <input type="checkbox" {...register("emailOnNewSocialMessage")} className="sr-only peer" />
                            <div className="w-11 h-5 bg-gray-300 rounded-full peer-checked:bg-[#262626]
                                group-hover:bg-[#262626] transition-colors duration-300">
                            </div>
                            <div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full
                                transition-transform duration-300
                                peer-checked:translate-x-5">
                            </div>
                        </label>
                    </div>

                    {errors.emailOnNewSocialMessage && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.emailOnNewSocialMessage.message}</p>}
                </div>

            </div>

            <div className='flex justify-center'>
                <button className={primaryButton} type="submit" disabled={loading}>
                    {loading ? 'Cargando...' : 'Actualizar'}
                </button>
            </div>
        </form>
    )
}
