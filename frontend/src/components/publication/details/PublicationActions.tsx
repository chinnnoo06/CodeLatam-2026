"use client"

import { ModalTrigger } from '@/components/ui/ModalTrigger'
import { ResponsiveModal } from '@/components/ui/ResponsiveModal'
import { BookmarkIcon, ChatBubbleOvalLeftIcon, HeartIcon } from '@heroicons/react/24/outline'
import { useEffect } from 'react'
import { toast } from 'react-toastify'
import { PublicationReactions } from './PublicationReactions'
import { usePublicationReaction } from '@/hooks/publication/usePublicationReaction'
import { useFavoritePublication } from '@/hooks/publication/useFavoritePublication'
import { useAnimatedAction } from '@/hooks/ui/useAnimatedAction'
import { Publication } from '@/schemas/publication/publication.schema'

type PublicationActionsProps = {
    publication: {
        isAuthor: boolean
        publicId: Publication['publicId']
        commentsCount: number
        hideLikes: Publication['hideLikes']
        hideComments: Publication['hideComments']
        isFavorite: Publication['isFavorite']
        isLiked: Publication['isLiked']
        user: Publication['user']
    }
    isDesktopDetails?: boolean,
    isModal?: boolean
    onOpenComments?: () => void
    onCloseModal?: () => void
}

export const PublicationActions = ({ publication, isDesktopDetails = false, isModal = false, onOpenComments, onCloseModal }: PublicationActionsProps) => {
    const { isFavorite, loading: loadingFavorite, handleClick: handleFavorite, error: errorFavorite } = useFavoritePublication({ publicId: publication.publicId })
    const { isLiked, reactionsCount: numberReactions, loading: loadingReaction, handleClick: handleReaction, error: errorReaction } = usePublicationReaction({ publicId: publication.publicId })
    const { animate: animateLike, handleAnimatedAction: handleAnimatedLike } = useAnimatedAction({ action: handleReaction })
    const { animate: animateFavorite, handleAnimatedAction: handleAnimatedFavorite } = useAnimatedAction({ action: handleFavorite })

    useEffect(() => {
        if (errorFavorite) toast.error(errorFavorite)
        if (errorReaction) toast.error(errorReaction)
    }, [errorFavorite, errorReaction])

    return (
        <div className="flex flex-col gap-1 px-4 py-2 lg:py-4">
            <div className="flex justify-between items-start gap-4 ">
                <div className="flex gap-2">
                    <div className="flex items-center  gap-1">
                        <button onClick={handleAnimatedLike} disabled={loadingReaction} className="cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                            <HeartIcon
                                className={`w-5 h-5 lg:w-6 lg:h-6 transition-all duration-200
                                    ${!loadingReaction? "hover:scale-105" : ""}
                                    ${isLiked ? "fill-red-500 text-red-500" : ""}
                                    ${animateLike ? "scale-150" : "scale-100"}`}
                            />
                        </button>

                        {!publication.hideLikes && numberReactions !== null && (
                            <ModalTrigger
                                renderTrigger={(onOpen) => (
                                    <button
                                        className="text-sm lg:text-base font-medium text-[#262626]/75 cursor-pointer"
                                        onClick={onOpen}
                                    >
                                        {numberReactions}
                                    </button>
                                )}
                            >
                                {(onClose, isOpen) => (
                                    <ResponsiveModal title="Likes" isModal={isModal} isOpen={isOpen} onClose={onClose}>
                                        <PublicationReactions publicId={publication.publicId} isAuthor={publication.isAuthor} publicationUser={publication.user} hideLikes={publication.hideLikes}
                                            onCloseModal={onCloseModal} />
                                    </ResponsiveModal>
                                )}
                            </ModalTrigger>
                        )}
                    </div>

                    {!publication.hideComments && (
                        <>
                            {isDesktopDetails ? (
                                <div className="flex items-center  gap-1">
                                    <ChatBubbleOvalLeftIcon className='w-5 h-5 lg:w-6 lg:h-6 cursor-pointer hover:scale-105' />
                                    <p className="text-sm lg:text-base font-medium text-[#262626]/75 cursor-pointer">
                                        {publication.commentsCount}
                                    </p>
                                </div>
                            ) : (
                                <div className="flex items-center gap-1" onClick={onOpenComments}>
                                    <ChatBubbleOvalLeftIcon className='w-5 h-5 lg:w-6 lg:h-6 cursor-pointer hover:scale-105' />
                                    <p className="text-sm lg:text-base font-medium text-[#262626]/75 cursor-pointer">
                                        {publication.commentsCount}
                                    </p>
                                </div>
                            )}
                        </>
                    )}

                </div>

                <button onClick={handleAnimatedFavorite} disabled={loadingFavorite} className="cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                    <BookmarkIcon
                        className={`w-5 h-5 lg:w-6 lg:h-6 transition-all duration-200
                            ${!loadingFavorite ? "hover:scale-105" : ""}
                            ${isFavorite ? "fill-black" : ""}
                            ${animateFavorite ? "scale-125" : "scale-100"}`}
                    />
                </button>
            </div>

        </div>
    )
}
