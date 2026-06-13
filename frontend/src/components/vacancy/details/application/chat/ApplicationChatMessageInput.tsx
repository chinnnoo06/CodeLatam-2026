import { useApplicationChat } from '@/hooks/vacancy/application/chat/useApplicationChat'
import { VacancyApplication } from '@/schemas/vacancy/application/application.schema'
import { ApplicationChatMessageForm, ApplicationChatMessageFormSchema } from '@/schemas/vacancy/application/chat/applicationChat.form.schema'
import { ApplicationChatPreview } from '@/schemas/vacancy/application/chat/applicationChat.schema'
import { Vacancy } from '@/schemas/vacancy/vacancy.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'

type ApplicationChatMessageInputProps = {
    vacancyPublicId: Vacancy['publicId'],
    applicationId: VacancyApplication['id'],
    chat: {
        id: ApplicationChatPreview['id']
        status: ApplicationChatPreview['status']
    }
}

export const ApplicationChatMessageInput = ({ vacancyPublicId, applicationId, chat }: ApplicationChatMessageInputProps) => {
    const { register, handleSubmit, watch, reset, formState: { errors } } = useForm({
        resolver: zodResolver(ApplicationChatMessageFormSchema)
    })
    const content = watch("content")

    const { addMessage } = useApplicationChat({ vacancyPublicId, applicationId, chatId: chat.id })

    useEffect(() => {
        if (addMessage.error) toast.error(addMessage.error)
    }, [addMessage.error])

    const onSubmit = async (data: ApplicationChatMessageForm) => {
        await addMessage.handleAddMessage(data)
        reset()
    }

    return (
        <div className="border-t border-[#262626]/25">
            {chat.status === "inactive" && (
                <div className="px-4 py-2 bg-[#262626]/5 text-center text-[10px] lg:text-xs text-[#262626]/75 select-none">
                    El chat está desactivado
                </div>
            )}
            <form
                className="relative flex items-center py-1 lg:py-2"
                onSubmit={handleSubmit(onSubmit)}
            >
                <textarea
                    id='content'
                    rows={1}
                    disabled={chat.status === "inactive"}
                    autoComplete="off"
                    placeholder="Escribe un mensaje..."
                    className="w-full pr-24 px-4 py-2 placeholder-gray-400 text-xs lg:text-sm resize-none max-h-28 overflow-y-auto focus:outline-none"
                    onInput={(e) => {
                        const el = e.currentTarget
                        el.style.height = "auto"
                        el.style.height = Math.min(el.scrollHeight, 112) + "px"
                    }}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault()

                            if (!addMessage.loading && !errors.content && content) {
                                handleSubmit(onSubmit)()
                            }
                        }
                    }}
                    {...register("content")}
                />

                <button
                    type='submit'
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#262626]/75 hover:text-[#262626] text-xs lg:text-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={addMessage.loading || !!errors.content || !content}
                >
                    Enviar
                </button>
            </form>
        </div>
    )
}
