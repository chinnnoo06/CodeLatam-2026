import { useComments } from "@/hooks/publication/comments/useComments"
import { useLockBodyScroll } from "@/hooks/ui/useLockBodyScroll"
import { PublicationParentComment, PublicationReplyComment } from "@/schemas/publication/comments/comment.schema"
import { Publication } from "@/schemas/publication/publication.schema"
import { modalOptionsButton } from "@/utils/styles/button"
import { useEffect } from "react"
import { toast } from "react-toastify"

type CommentOptionsModalProps = {
    publicationPublicId: Publication['publicId']
    isPublicationAuthor: Publication['isAuthor']
    isAuthor: PublicationParentComment['isAuthor'] | PublicationReplyComment['isAuthor']
    commentId: PublicationParentComment['id'] | PublicationReplyComment['id']
    parentId?: PublicationReplyComment['parentId']
    repliesCount?: PublicationParentComment['repliesCount']
    isModal?: boolean
    isOpen: boolean
    onClose: () => void
}

export const CommentOptionsModal = ({ publicationPublicId, isPublicationAuthor, isAuthor, commentId, parentId, repliesCount, isModal = false, isOpen, onClose }: CommentOptionsModalProps) => {
    useLockBodyScroll()
    const { deleteComment } = useComments({ publicationPublicId })

    useEffect(() => {
        if (deleteComment.error) toast.error(deleteComment.error)
    }, [deleteComment.error])

    return (
        <div
            className={`fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm px-5 transition-all duration-300 
                ${isModal ? 'bg-black/10' : 'bg-black/40'} ${isOpen ? 'opacity-100' : 'opacity-0'}`}
            onClick={onClose}
        >
            <div className={`relative max-w-lg w-full bg-white rounded-lg shadow-lg flex flex-col transition-all duration-300 ease-out origin-center
                            ${isOpen ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-2 pointer-events-none"}`}
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex flex-col">
                    {(isPublicationAuthor || isAuthor) && (
                        <>
                            <button className={`${modalOptionsButton} text-red-600/75`} onClick={() => deleteComment.handleDeleteComment(commentId, parentId, repliesCount)} disabled={deleteComment.loading}>
                                Eliminar Comentario
                            </button>
                            <div className="border-t border-[#262626]/25" />
                        </>
                    )}

                    {!isAuthor && (
                        <>
                            <button className={modalOptionsButton}>
                                Reportar Comentario
                            </button>
                            <div className="border-t border-[#262626]/25" />
                        </>
                    )}

                    <button
                        onClick={onClose}
                        className={modalOptionsButton}
                    >
                        Cancelar
                    </button>

                </div>
            </div>
        </div>
    )
}
