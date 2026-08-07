"use client"

import { useChatMessageForm } from '@/hooks/common/useChatMessageForm'
import { useSocialChat } from '@/hooks/social/socialChat/useSocialChat'
import { SocialChat } from '@/schemas/social/socialChat/socialChat.schema'
import { useEffect } from 'react'
import { toast } from 'react-toastify'

type SocialChatMessageInputProps = {
    chatId: SocialChat['id']
    isWidget?: boolean
}

export const SocialChatMessageInput = ({ chatId, isWidget = false }: SocialChatMessageInputProps) => {
    const { addMessage } = useSocialChat({ chatId })

    useEffect(() => {
        if (addMessage.error) toast.error(addMessage.error)
    }, [addMessage.error])

    const { register, handleSubmit, content, errors } = useChatMessageForm({
        onSubmit: addMessage.handleAddMessage,
    })

    return (
        <div className="border-t border-[#262626]/25">

            <form
                className="relative flex items-center py-1 lg:py-2"
                onSubmit={handleSubmit}
            >
                <textarea
                    id='content'
                    rows={1}
                    autoComplete="off"
                    placeholder="Escribe un mensaje..."
                    className={`w-full pr-24 py-2 text-xs lg:text-sm resize-none max-h-28 overflow-y-auto focus:outline-none bg-transparent placeholder-gray-400 ${isWidget ? 'pl-2.5' : 'pl-5'}`}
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
                    className={`absolute top-1/2 -translate-y-1/2 text-xs lg:text-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-[#262626]/75 hover:text-[#262626] ${isWidget ? 'right-2.5' : 'right-4'}`}
                    disabled={addMessage.loading || !!errors.content || !content}
                >
                    Enviar
                </button>
            </form>
        </div>
    )
}
