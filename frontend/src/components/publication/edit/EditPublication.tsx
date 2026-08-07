"use client"

import { PublicationProps } from '../types/publication.type'
import { usePublication } from '@/hooks/publication/usePublication'
import { useEffect } from 'react'
import { toast } from 'react-toastify'
import { primaryButton } from '@/utils/styles/button'
import { usePublicationForm } from '@/hooks/publication/usePublicationForm'
import { PublicationForm as TPublicationForm} from '@/schemas/publication/publication.form.schema'
import { PublicationForm } from '../PublicationForm'
import { PublicationImages } from '../details/PublicationImages'

export const EditPublication = ({ publication, onCloseModal, isModal }: PublicationProps) => {
    const { updatePublication } = usePublication({ publicId: publication.user.publicId })
    const { form } = usePublicationForm({
        defaultValues: {
            content: publication.content,
            hideLikes: publication.hideLikes,
            hideComments: publication.hideComments
        }
    })

    useEffect(() => {
        if (updatePublication.error) toast.error(updatePublication.error)
    }, [updatePublication.error])

    useEffect(() => {
        if (updatePublication.success) {
            toast.success(updatePublication.success, { className: "toast-success" })

            if (onCloseModal) {
                onCloseModal()
            }
        }
    }, [updatePublication.success])

    const onSubmit = async (data: TPublicationForm) => {
        await updatePublication.handleUpdatePublication(publication.publicId, data)
    }

    return (
        <div className={`flex flex-col w-full lg:h-[80vh] rounded-lg bg-white ${isModal ? 'shadow-lg' : 'border border-[#262626]/15'}`}>

            {/* HEADER */}
            {isModal && (
                <div className="hidden lg:flex items-center justify-center py-2 bg-[#f4f1f1] rounded-t-lg border-b border-[#262626]/15 shrink-0">
                    <h3 className="text-base lg:text-lg font-semibold">
                        Editar Publicación
                    </h3>
                </div>
            )}


            {/* CONTENT */}
            <div className="flex flex-col lg:flex-row flex-1 min-h-0 w-full overflow-y-auto">

                <div className={`relative overflow-hidden bg-black w-auto max-w-full lg:max-w-[45%] aspect-4/5 lg:h-full shrink-0 ${isModal ? 'lg:rounded-bl-lg' : 'rounded-t-lg lg:rounded-t-none lg:rounded-l-lg'}`}>
                    <PublicationImages imagesPublication={publication.imagesPublication.map(img => img.image)} useBackendUrl={true} />
                </div>

                <div className='flex flex-col flex-1 min-h-0 p-5'>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5 w-full h-full">

                        <PublicationForm register={form.register} errors={form.errors} />

                        <button className={`${primaryButton} justify-center w-full mt-auto`} type="submit" disabled={updatePublication.loading}>
                            {updatePublication.loading ? 'Cargando...' : 'Actualizar'}
                        </button>

                    </form>
                </div>

            </div>

        </div>
    )
}
