import { useComments } from '@/hooks/publication/comments/useComments'
import { usePublicationInteractionStore } from '@/stores/publicationInteractionStore'
import { useEffect, useRef } from 'react'
import { PublicationHeader } from './details/PublicationHeader'
import { PublicationImages } from './details/PublicationImages'
import { PublicationActions } from './details/PublicationActions'
import { PublicationContent } from './details/PublicationContent'
import { PublicationComents } from './details/comment/PublicationComents'
import { Publication } from '@/schemas/publication/publication.schema'
import { useModalPresence } from '@/hooks/ui/useModalPresence'
import { CommentsModal } from './details/comment/CommentsModal'
import { surface } from '@/utils/styles/surface'

export const FeedPublicationCard = ({ publication }: { publication: Publication }) => {
    const scrollToTopRef = useRef<() => void>(() => { })

    const initializePublicationInteraction = usePublicationInteractionStore(state => state.initializePublicationInteraction)
    const { commentsCount, setReplyTo } = useComments({
        publicationPublicId: publication.publicId
    })

    const { isOpen: isCommentsOpen, isRendered: isCommentsRendered, openModal: openComments, closeModal: closeComments } = useModalPresence()

    useEffect(() => {
        initializePublicationInteraction(
            publication.publicId,
            {
                isLiked: publication.isLiked,
                reactionsCount: publication.reactionsCount ?? 0,
                isFavorite: publication.isFavorite,
                commentsCount: publication.commentsCount ?? 0,
            }
        )
    }, [publication.publicId])

    return (
        <div className={`${surface} md:rounded-lg w-full md:max-w-118 mx-auto`}>
            <div className='flex flex-col w-full h-full'>
                <PublicationHeader
                    publication={{
                        isAuthor: publication.isAuthor,
                        publicId: publication.publicId,
                        user: publication.user
                    }}
                />

                    <PublicationImages imagesPublication={publication.imagesPublication.map(img => img.image)} useBackendUrl={true} />
                <PublicationActions
                    publication={{
                        isAuthor: publication.isAuthor,
                        publicId: publication.publicId,
                        commentsCount: commentsCount,
                        hideLikes: publication.hideLikes,
                        hideComments: publication.hideComments,
                        isFavorite: publication.isFavorite,
                        isLiked: publication.isLiked,
                        user: publication.user
                    }}
                    isFeedCard={true}
                    onOpenComments={openComments}
                />
                <div className="max-h-50 overflow-y-auto px-5 pb-5">
                    <PublicationContent publication={{
                        isAuthor: publication.isAuthor,
                        user: publication.user,
                        content: publication.content,
                        createdAt: publication.createdAt
                    }}
                    />
                </div>
            </div>

            {isCommentsRendered && (
                <CommentsModal

                    publicationPublicId={publication.publicId}
                    isOpen={isCommentsOpen}
                    onClose={closeComments}
                    scrollToTopRef={scrollToTopRef}
                >
                    <PublicationComents
                        publication={{
                            isAuthor: publication.isAuthor,
                            publicId: publication.publicId,
                            hideComments: publication.hideComments
                        }}
                        onReply={setReplyTo}
                        scrollToTopRef={scrollToTopRef}
                    />
                </CommentsModal>
            )}
        </div>
    )
}
