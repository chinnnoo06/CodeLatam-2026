import { ModalTrigger } from "@/components/ui/ModalTrigger"
import { Spinner } from "@/components/ui/Spinner"
import { useRouter } from "@/lib/I18n/navigation"
import { CheckBadgeIcon, EllipsisHorizontalIcon } from "@heroicons/react/24/outline"
import Image from "next/image"
import { useEffect, useState } from "react"
import { CommentReactionButton } from "./CommentReactionButton"
import { CommentOptionsModal } from "./CommentOptionsModal"
import { formatTimeAgo } from "@/utils/format"
import { getProfilePhotoUrl } from "@/utils/media"
import { ReplyCommentItem } from "./ReplyCommentItem"
import { useGetReplyComments } from "@/hooks/publication/comments/useGetReplyComments"
import { useCommentInteraction } from "@/hooks/publication/comments/useCommentInteraction"
import { PublicationParentComment, PublicationReplyComment } from "@/schemas/publication/comments/comment.schema"
import { Publication } from "@/schemas/publication/publication.schema"
import { useCommentInteractionStore } from "@/stores/commentInteractionStore"

type ParentCommentItemProps = {
    publicationPublicId: Publication['publicId']
    parentComment: PublicationParentComment
    isPublicationAuthor: Publication['isAuthor'],
    onReply: (data: {
        parentId: number
        replyToId: number
        username: string
    }) => void
    isModal?: boolean
    onCloseModal?: () => void
}

export const ParentCommentItem = ({ publicationPublicId, parentComment, isPublicationAuthor, onReply, isModal = false, onCloseModal }: ParentCommentItemProps) => {
    const router = useRouter()
    const [isOpen, setIsOpen] = useState(false)

    const { replyComments, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useGetReplyComments({ publicationPublicId, parentId: parentComment.id, enabled: isOpen })

    const { repliesCount } = useCommentInteraction({ publicationPublicId, commentId: parentComment.id })

    const initializeCommentInteraction = useCommentInteractionStore(state => state.initializeCommentInteraction)

    useEffect(() => {
        initializeCommentInteraction(
            parentComment.id,
            {
                isLiked: parentComment.isLiked,
                reactionsCount: parentComment.reactionsCount ?? 0,
                repliesCount: parentComment.repliesCount ?? 0
            }
        )
    }, [parentComment])


    useEffect(() => {
        if (isOpen && !isLoading && replyComments.length === 0) {
            setIsOpen(false)
        }
    }, [replyComments, isOpen, isLoading])

    const handleMore = () => {
        if (!hasNextPage || isFetchingNextPage) return

        fetchNextPage()
    }

    const handleGoProfile = (isAuthor: boolean, userPublicId: string, userName: string) => {
        const url = isAuthor ? '/my-profile' : `/profile/${userName}--${userPublicId}`

        if (onCloseModal) {
            setTimeout(() => {
                router.push(url)
            }, 50)
            onCloseModal()
        } else {
            router.push(url)
        }
    }

    return (
        <div className="flex flex-col gap-5">
            <div className="flex justify-between items-start gap-5">
                <div className="flex items-start gap-2 min-w-0 " >
                    <Image
                        width={100}
                        height={100}
                        src={getProfilePhotoUrl(
                            parentComment.user.profilePhoto,
                            parentComment.user.role,
                        )}
                        onClick={() => handleGoProfile(parentComment.isAuthor, parentComment.user.publicId, parentComment.user.userName)}
                        alt='Foto de Perfil'
                        className='shrink-0 w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 rounded-full object-cover'
                        priority
                    />

                    <div className="flex flex-col gap-1 min-w-0">
                        <div className="flex items-center gap-1 min-w-0">
                            <div className="text-xs lg:text-sm text-[#262626]/75 leading-snug whitespace-pre-line">
                                <div onClick={() => handleGoProfile(parentComment.isAuthor, parentComment.user.publicId, parentComment.user.userName)} className="inline-flex items-center gap-1 font-medium mr-1 hover:underline decoration-2 underline-offset-2 cursor-pointer">
                                    <span className="truncate max-w-30">
                                        {parentComment.user.userName}
                                    </span>

                                    {parentComment.user.role === "company" && (
                                        <CheckBadgeIcon className="w-3.5 h-3.5 text-[#F2A922] shrink-0" />
                                    )}
                                </div>

                                <span className="font-normal">
                                    {parentComment.content}
                                </span>

                            </div>
                        </div>
                        <div className="flex gap-2">
                            <span className="text-[10px] lg:text-xs text-[#262626]/75 font-medium">{formatTimeAgo(parentComment.createdAt)}</span>

                            <span onClick={() => onReply({
                                parentId: parentComment.id,
                                replyToId: parentComment.id,
                                username: parentComment.user.userName
                            })}
                                className="w-fit inline-block text-[10px] lg:text-xs font-medium text-[#262626]/75 cursor-pointer hover:underline decoration-2 underline-offset-2">
                                Responder
                            </span>

                            <ModalTrigger
                                renderTrigger={(onOpen) => (
                                    <button
                                        className="text-[#262626]/75 hover:text-[#F2A922] transition-colors duration-300 cursor-pointer"
                                        onClick={onOpen}
                                    >
                                        <EllipsisHorizontalIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5 " />
                                    </button>
                                )}
                            >
                                {(onClose, isOpen) => (
                                    <CommentOptionsModal
                                        publicationPublicId={publicationPublicId}
                                        isPublicationAuthor={isPublicationAuthor}
                                        isAuthor={parentComment.isAuthor}
                                        commentId={parentComment.id}
                                        repliesCount={repliesCount}
                                        isModal={isModal}
                                        isOpen={isOpen}
                                        onClose={onClose}
                                    />
                                )}
                            </ModalTrigger>
                        </div>
                        {repliesCount > 0 && !isOpen && (
                            <button
                                onClick={() => setIsOpen(true)}
                                className="text-[10px] lg:text-xs text-[#262626]/75 font-medium hover:underline w-fit"
                            >
                                Ver respuestas ({repliesCount})
                            </button>
                        )}
                    </div>

                </div>

                <div className="flex items-end">
                    <CommentReactionButton publicationPublicId={publicationPublicId} commentId={parentComment.id} />
                </div>

            </div>

            {isOpen && (
                <div className="flex flex-col gap-2 ml-8 sm:ml-9 lg:ml-10">
                    {isLoading ? <Spinner dotSize="w-2 h-2" /> : (
                        <>
                            {replyComments.map((replyComment) => (
                                <ReplyCommentItem
                                    key={replyComment.id}
                                    publicationPublicId={publicationPublicId}
                                    replyComment={replyComment}
                                    isPublicationAuthor={isPublicationAuthor}
                                    onReply={onReply}
                                    parentCommentId={parentComment.id}
                                    handleGoProfile={handleGoProfile}
                                    isModal={isModal}
                                />
                            ))}

                            {hasNextPage && (
                                <button
                                    onClick={handleMore}
                                    className="text-[10px] lg:text-xs text-[#262626]/75 font-medium hover:underline w-fit"
                                >
                                    Ver más respuestas
                                </button>
                            )}
                            {isFetchingNextPage && (
                                <Spinner dotSize="w-2 h-2" />
                            )}
                        </>
                    )}

                </div>
            )}
        </div>
    )
}
