import { PublicationForm as TPublicationForm } from "@/schemas/publication/publicacion.form.schema"
import { input } from "@/utils/styles/form"
import { FieldErrors, UseFormRegister } from "react-hook-form"

type PublicationFormProps = {
    register: UseFormRegister<TPublicationForm>
    errors: FieldErrors<TPublicationForm>
}

export const PublicationForm = ({ register, errors }: PublicationFormProps) => {
    return (
        <>
            <textarea
                {...register("content")}
                placeholder="Escribe el contenido..."
                maxLength={500}
                className={`${input} resize-none h-52`}
            />
            {errors.content && (
                <p className="text-red-500 text-xs lg:text-sm mt-1">
                    {errors.content.message}
                </p>
            )}

            <div className="border-t border-[#262626]/25" />

            <div className="flex flex-col gap-4">
                <h3 className="font-semibold text-base lg:text-lg text-[#262626]">
                    Configuración avanzada
                </h3>

                <div className='flex flex-col gap-1'>
                    <div className="flex justify-between items-center py-1">
                        <span className='text-sm lg:text-base font-medium'>Ocultar likes</span>

                        <label className="relative inline-flex items-center cursor-pointer group">
                            <input
                                type="checkbox"
                                {...register("hideLikes")}
                                className="sr-only peer"
                            />
                            <div className="w-11 h-5 bg-gray-300 rounded-full peer-checked:bg-[#262626] 
                                group-hover:bg-[#262626] transition-colors duration-200">
                            </div>
                            <div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full 
                        transition-transform duration-200 
                        peer-checked:translate-x-5">
                            </div>
                        </label>
                    </div>
                    <span className='text-xs text-[#262626]/75 text-justify'>
                        Solo tú verás el número total de Me gusta de esta publicación.
                        Puedes cambiar esta opción más adelante en el menú
                        de la publicación
                    </span>
                </div>

                <div className='flex flex-col gap-1'>
                    <div className="flex justify-between items-center py-1">
                        <span className='text-sm lg:text-base font-medium '>Desactivar comentarios</span>

                        <label className="relative inline-flex items-center cursor-pointer group">
                            <input
                                type="checkbox"
                                {...register("hideComments")}
                                className="sr-only peer"
                            />
                            <div className="w-11 h-5 bg-gray-300 rounded-full peer-checked:bg-[#262626] 
                            group-hover:bg-[#262626] transition-colors duration-200">
                            </div>
                            <div className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full 
                        transition-transform duration-200 
                        peer-checked:translate-x-5">
                            </div>
                        </label>
                    </div>

                    <span className='text-xs text-[#262626]/75 text-justify'>
                        Ningun usuario podra comentar en esta publicación.
                        Puedes cambiar esta opción más adelante en el menú
                        de la publicación.
                    </span>
                </div>
            </div>

            <div className="border-t border-[#262626]/25" />
        </>
    )
}
