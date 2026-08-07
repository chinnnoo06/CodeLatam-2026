import { ModalTrigger } from '@/components/ui/ModalTrigger'
import { getProfilePhotoUrl } from '@/utils/media'
import { CheckBadgeIcon, EllipsisHorizontalIcon } from '@heroicons/react/24/outline'
import Image from 'next/image'
import { CommentOptionsModal } from './CommentOptionsModal'
import { CommentReactionButton } from './CommentReactionButton'
import { formatTimeAgo } from '@/utils/format'
import { useGetCurrentUserId } from '@/hooks/common/useGetCurrentUserId'
import { useCommentInteraction } from '@/hooks/publication/comments/useCommentInteraction'
import { PublicationParentComment, PublicationReplyComment } from '@/schemas/publication/comments/comment.schema'
import { Publication } from '@/schemas/publication/publication.schema'
import { useCommentInteractionStore } from '@/stores/commentInteractionStore'
import { useEffect } from 'react'

type ReplyCommentItemProps = {
    publicationPublicId: Publication['publicId']
    replyComment: PublicationReplyComment
    isPublicationAuthor: Publication['isAuthor'],
    onReply: (data: {
        parentId: number
        replyToId: number
        username: string
    }) => void
    parentCommentId: PublicationParentComment['id'],
    handleGoProfile: (
        isAuthor: boolean,
        userPublicId: string,
        userName: string
    ) => void,
    isModal?: boolean,
}

export const ReplyCommentItem = ({ publicationPublicId, replyComment, isPublicationAuthor, onReply, parentCommentId, handleGoProfile, isModal = false }: ReplyCommentItemProps) => {
    const currentUserId = useGetCurrentUserId()

    const initializeCommentInteraction = useCommentInteractionStore(state => state.initializeCommentInteraction)

    useEffect(() => {
        initializeCommentInteraction(
            replyComment.id,
            {
                isLiked: replyComment.isLiked,
                reactionsCount: replyComment.reactionsCount ?? 0
            }
        )
    }, [replyComment])
    
    return (
        <div className="flex justify-between items-start gap-5">

            <div className="flex items-start gap-2 min-w-0">
                <Image
                    width={100}
                    height={100}
                    src={getProfilePhotoUrl(
                        replyComment.user.profilePhoto,
                        replyComment.user.role,
                    )}
                    onClick={() => handleGoProfile(replyComment.isAuthor, replyComment.user.publicId, replyComment.user.userName)}
                    alt='Foto de Perfil'
                    className='shrink-0 w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 rounded-full object-cover'
                />

                <div className="flex flex-col gap-1 min-w-0">
                    <div className="text-xs lg:text-sm text-[#262626]/75 leading-snug whitespace-pre-line">

                        <div onClick={() => handleGoProfile(replyComment.isAuthor, replyComment.user.publicId, replyComment.user.userName)}
                            className="inline-flex items-center gap-1 font-medium mr-1 hover:underline decoration-2 underline-offset-2 cursor-pointer"
                        >
                            <span className="truncate max-w-30">
                                {replyComment.user.userName}
                            </span>

                            {replyComment.user.role === "company" && (
                                <CheckBadgeIcon className="w-3.5 h-3.5 text-[#F2A922] shrink-0" />
                            )}
                        </div>

                        <span className="mr-1 text-[#262626] font-medium cursor-pointer hover:underline decoration-2 underline-offset-2"
                            onClick={() => handleGoProfile(replyComment.replyTo.user.id === currentUserId, replyComment.replyTo.user.publicId, replyComment.replyTo.user.userName)}
                        >
                            @{replyComment.replyTo.user.userName}
                        </span>

                        <span className="font-normal">
                            {replyComment.content}
                        </span>
                    </div>

                    <div className="flex gap-2">
                        <span className="text-[10px] lg:text-xs text-[#262626]/75 font-medium">{formatTimeAgo(replyComment.createdAt)}</span>

                        <span onClick={() => onReply({
                            parentId: parentCommentId,
                            replyToId: replyComment.id,
                            username: replyComment.user.userName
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
                                    isAuthor={replyComment.isAuthor}
                                    commentId={replyComment.id}
                                    parentId={replyComment.parentId}
                                    isModal={isModal}
                                    isOpen={isOpen}
                                    onClose={onClose}
                                />
                            )}
                        </ModalTrigger>
                    </div>
                </div>
            </div>

            <div className="flex items-end">
                <CommentReactionButton publicationPublicId={publicationPublicId} commentId={replyComment.id} />
            </div>
        </div>
    )
}
