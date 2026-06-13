"use client"

import { primaryButton } from '@/utils/styles/button'
import { input, label, select } from '@/utils/styles/form'
import { toast } from 'react-toastify'
import { formatDate } from '@/utils/format'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from "@hookform/resolvers/zod"
import { ChevronDownIcon } from '@heroicons/react/24/outline'
import { useFormStatus } from '@/hooks/form/useFormStatus'
import { updateCompanyProfile } from '@/actions/company/update-company-profile.action'
import { UpdateCompanyForm, UpdateCompanyFormSchema } from '@/schemas/company/company.form.schema'
import { EditProfileProps } from '../compant.type'

export const CompanyUpdateInfoForm = ({ profile, catalogs }: EditProfileProps) => {
    const router = useRouter()

    const initialValues: UpdateCompanyForm = {
        name: profile.name,
        description: profile.description,
        creationDate: formatDate(profile.creationDate),
        sectorId: profile.sectorId,
        companySizeId: profile.companySizeId,
        webSiteUrl: profile.webSiteUrl ?? undefined
    }

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(UpdateCompanyFormSchema),
        defaultValues: initialValues,
        shouldUnregister: true
    })

    const { loading, startLoading, stopLoading } = useFormStatus()

    const onSubmit = async (data: UpdateCompanyForm) => {
        startLoading()
        const res = await updateCompanyProfile(data)
        stopLoading()

        if (res.error) toast.error(res.error)

        if (res.success) {
            toast.success(res.success, { className: "toast-success" })
            router.refresh()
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
                    <label htmlFor="description" className={label}>Descripción <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
                    <textarea id='description' {...register("description")} placeholder="Escribe la descripción de la empresa" maxLength={500} className={`${input} resize-none min-h-40 max-h-40`} />
                    {errors.description && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.description.message}</p>}
                </div>

                <div className="form-group">
                    <label htmlFor="creationDate" className={label}>Fecha de creación <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
                    <input id="creationDate" type="date" {...register("creationDate")} className={input} />
                    {errors.creationDate && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.creationDate.message}</p>}
                </div>

                <div className="form-group">
                    <label htmlFor="sectorId" className={label}>Sector <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
                    <div className="relative">
                        <select id="sectorId" {...register("sectorId")} className={select}>
                            <option value="">Seleccione</option>

                            {catalogs.sectors.map((sector) => (
                                <option key={sector.id} value={sector.id}>
                                    {sector.name}
                                </option>
                            ))}

                        </select>
                        <ChevronDownIcon
                            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 lg:w-5 lg:h-5 text-[#262626]"
                        />
                    </div>
                    {errors.sectorId && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.sectorId.message}</p>}
                </div>

                <div className="form-group">
                    <label htmlFor="companySizeId" className={label}>Tamaño de empresa <span className="font-light text-red-500 text-xs lg:text-sm">*</span></label>
                    <div className="relative">
                        <select id="companySizeId" {...register("companySizeId")} className={select}>
                            <option value="">Seleccione</option>

                            {catalogs.companySizes.map((companySize) => (
                                <option key={companySize.id} value={companySize.id}>
                                    {companySize.name} - {companySize.quantity}
                                </option>
                            ))}
                        </select>
                        <ChevronDownIcon
                            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 lg:w-5 lg:h-5 text-[#262626]"
                        />
                    </div>
                    {errors.companySizeId && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.companySizeId.message}</p>}
                </div>

                <div className="form-group">
                    <label htmlFor="webSiteUrl" className={label}>Sitio web</label>
                    <input type="text" id="webSiteUrl" placeholder="https://misitio.com" {...register("webSiteUrl")} className={input} />
                    {errors.webSiteUrl && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.webSiteUrl.message}</p>}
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