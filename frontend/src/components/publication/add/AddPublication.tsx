"use client"

import { toast } from 'react-toastify'
import { deleteButton, primaryButton, secondaryButton } from '@/utils/styles/button'
import { useEffect, useState } from 'react'
import { TrashIcon } from '@heroicons/react/24/outline'
import { PublicationImage } from './types/addPublication.type'
import { usePublication } from '@/hooks/publication/usePublication'
import { PublicationForm } from '../PublicationForm'
import { usePublicationForm } from '@/hooks/publication/usePublicationForm'
import { PublicationForm as TPublicationForm } from '@/schemas/publication/publication.form.schema'
import { PublicationImages } from '../details/PublicationImages'


type AddPublicationFormProps = {
  publicationImages: PublicationImage[]
  setPulicationImages: React.Dispatch<React.SetStateAction<PublicationImage[]>>
  onClose: () => void,
  publicId: string,
  onCloseModal?: () => void
  isModal?: boolean
}

export const AddPublication = ({ publicationImages, setPulicationImages, onClose, publicId, onCloseModal, isModal = false }: AddPublicationFormProps) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const { addPublication } = usePublication({ publicId })
  const { form } = usePublicationForm({
    defaultValues: {
      content: "",
      hideLikes: false,
      hideComments: false
    }
  })

  useEffect(() => {
    if (addPublication.error) toast.error(addPublication.error)
  }, [addPublication.error])

  useEffect(() => {
    if (addPublication.success) {
      toast.success(addPublication.success, { className: "toast-success" })
      setPulicationImages([])
      if (onCloseModal) {
        onCloseModal()
      } else {
        onClose()
      }
    }
  }, [addPublication.success])

  const onSubmit = async (data: TPublicationForm) => {
    const files = publicationImages.map(img => img.file)
    await addPublication.handleAddPublication(data, files)
  }

  const handleRemoveImage = (index: number) => {
    setPulicationImages(prev => {
      const copy = [...prev]
      const removed = copy[index]

      if (!removed) return prev 

      URL.revokeObjectURL(removed.preview)
      copy.splice(index, 1)

      if (copy.length === 0) {
        onClose()
      }

      return copy
    })

    if (currentIndex > 0) setCurrentIndex(prev => prev - 1)
  }

  return (
    <div className='flex flex-col lg:flex-row flex-1 min-h-0 w-full h-full overflow-y-auto'>

      {publicationImages.length > 0 && (

        <div className={`relative overflow-hidden bg-black w-auto max-w-full lg:max-w-[45%] aspect-4/5 lg:h-full shrink-0 ${isModal ? 'lg:rounded-bl-lg' : 'rounded-t-lg lg:rounded-t-none lg:rounded-l-lg'}`}>
          <PublicationImages imagesPublication={publicationImages.map(img => img.preview)} fillContainer={true} />

          {/* Indicadores de puntos sobre la imagen (abajo) */}
          {publicationImages.length > 1 && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center justify-center gap-2 z-10">
              {publicationImages.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`transition-all duration-300 rounded-full cursor-pointer ${idx === currentIndex
                    ? 'w-2 h-2 bg-[#F2A922]'
                    : 'w-2 h-2 bg-white/50 hover:bg-[#F2A922]/70'
                    }`}
                />
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={() => handleRemoveImage(currentIndex)}
            className={`${deleteButton} absolute top-3 right-3 z-10 py-1.5 px-3 bg-red-50`}
          >
            <TrashIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5" />
          </button>
        </div>
      )}

      <div className='flex flex-col flex-1 min-h-0 h-full p-5'>
        <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5 w-full h-full">

          <PublicationForm register={form.register} errors={form.errors} />

          <div className="flex gap-2 justify-center">
            <button className={`${secondaryButton} justify-center w-full`} type="button" disabled={addPublication.loading} onClick={onClose}>
              Cancelar
            </button>
            <button className={`${primaryButton} justify-center w-full `} type="submit" disabled={addPublication.loading}>
              {addPublication.loading ? 'Cargando...' : 'Publicar'}
            </button>

          </div>

        </form>
      </div>
    </div>
  )
}