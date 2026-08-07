import { useChatMessageForm } from '@/hooks/common/useChatMessageForm'
import { useApplicationChat } from '@/hooks/vacancy/application/chat/useApplicationChat'
import { VacancyApplication } from '@/schemas/vacancy/application/application.schema'
import { ApplicationChatPreview } from '@/schemas/vacancy/application/chat/applicationChat.schema'
import { Vacancy } from '@/schemas/vacancy/vacancy.schema'
import { useEffect } from 'react'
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
    const { addMessage } = useApplicationChat({ vacancyPublicId, applicationId, chatId: chat.id })

    useEffect(() => {
        if (addMessage.error) toast.error(addMessage.error)
    }, [addMessage.error])

    const { register, handleSubmit, content, errors } = useChatMessageForm({
        onSubmit: addMessage.handleAddMessage,
    })


    return (
        <div className="border-t border-[#262626]/25">
            {chat.status === "inactive" && (
                <div className="px-5 py-2 bg-[#262626]/5 text-center text-[10px] lg:text-xs text-[#262626]/75 select-none">
                    El chat está desactivado
                </div>
            )}
            <form
                className="relative flex items-center py-1 lg:py-2"
                onSubmit={handleSubmit}
            >
                <textarea
                    id='content'
                    rows={1}
                    disabled={chat.status === "inactive"}
                    autoComplete="off"
                    placeholder="Escribe un mensaje..."
                    className="w-full pr-24 px-5 py-2 placeholder-gray-400 text-xs lg:text-sm resize-none max-h-28 overflow-y-auto focus:outline-none"
                    onInput={(e) => {
                        const el = e.currentTarget
                        el.style.height = "auto"
                        el.style.height = Math.min(el.scrollHeight, 112) + "px"
                    }}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault()

                            if (!addMessage.loading && !errors.content && content) {
                                 handleSubmit()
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
