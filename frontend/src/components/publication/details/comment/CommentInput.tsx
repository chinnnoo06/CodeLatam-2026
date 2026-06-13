import { useComments } from '@/hooks/publication/comments/useComments'
import { PublicationCommentForm, PublicationCommentFormSchema } from '@/schemas/publication/comments/comment.form.schema'
import { ReplyTo } from '@/schemas/publication/comments/comment.schema'
import { Publication } from '@/schemas/publication/publication.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'

type CommentInputProps = {
    publicationPublicId: Publication['publicId']
    replyTo: ReplyTo,
    clearReply: () => void
    scrollToTopRef: React.MutableRefObject<() => void>
}

export const CommentInput = ({ replyTo, clearReply, publicationPublicId, scrollToTopRef }: CommentInputProps) => {
    const { addComment } = useComments({ publicationPublicId, replyTo, clearReply })

    const { register, handleSubmit, watch, reset, formState: { errors } } = useForm({
        resolver: zodResolver(PublicationCommentFormSchema)
    })
    const content = watch("content")

    const textareaRef = useRef<HTMLTextAreaElement | null>(null)

    const { ref: registerRef, ...rest } = register("content")

    useEffect(() => {
        if (replyTo?.username) {
            setTimeout(() => {
                textareaRef.current?.focus()
            }, 0)
        }
    }, [replyTo?.username])

    useEffect(() => {
        if (addComment.error) toast.error(addComment.error)
    }, [addComment.error])

    const onSubmit = async (data: PublicationCommentForm) => {
        await addComment.handleAddComment(data, scrollToTopRef)
        reset()
    }

    return (
        <div className="border-t border-[#262626]/25">

            {replyTo?.username && (
                <div className="flex items-center justify-between px-4 py-2 bg-[#262626]/5 border-b border-[#262626]/10 text-xs lg:text-sm">
                    <span className=" text-[#262626]/75">
                        Respondiendo a <span className='font-medium'>@{replyTo?.username}</span>
                    </span>

                    <button
                        type="button"
                        onClick={clearReply}
                        className=" text-[#262626]/60 hover:text-red-500 cursor-pointer"
                    >
                        Cancelar
                    </button>
                </div>
            )}

            <form
                className="relative flex items-center py-1 lg:py-2"
                onSubmit={handleSubmit(onSubmit)}
            >
                <textarea
                    id='content'
                    autoComplete="off"
                    rows={1}
                    placeholder="Agrega un comentario..."
                    className="w-full pr-24 px-4 py-2 placeholder-gray-400 text-xs lg:text-sm resize-none max-h-28 overflow-y-auto focus:outline-none"
                    onInput={(e) => {
                        const el = e.currentTarget
                        el.style.height = "auto"
                        el.style.height = Math.min(el.scrollHeight, 112) + "px"
                    }}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault()

                            if (!addComment.loading && !errors.content && content) {
                                handleSubmit(onSubmit)()
                            }
                        }
                    }}
                    {...rest}
                    ref={(el) => {
                        registerRef(el)
                        textareaRef.current = el
                    }}
                />

                <button
                    type='submit'
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[#262626]/75 hover:text-[#262626] text-xs lg:text-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    disabled={addComment.loading || !!errors.content || !content}
                >
                    Publicar
                </button>
            </form>
        </div>
    )
}
