"use client"

import { PublicationProps } from "./types/publication.type"
import { PublicationHeader } from "./details/PublicationHeader"
import { PublicationContent } from "./details/PublicationContent"
import { PublicationImages } from "./details/PublicationImages"
import { PublicationActions } from "./details/PublicationActions"
import { PublicationComents } from "./details/comment/PublicationComents"
import { useRef } from "react"
import { CommentInput } from "./details/comment/CommentInput"
import { useCommentsInteraction } from "@/hooks/publication/comments/useCommentsInteraction"

export const PublicationDetails = ({ publication, onCloseModal, isModal = false }: PublicationProps) => {
    const scrollToTopRef = useRef<() => void>(() => { })

    const { commentsCount, replyTo, setReplyTo } = useCommentsInteraction({
        publicationPublicId: publication.publicId,
    })

    return (
        <div className={`flex w-full h-[80vh] rounded-lg overflow-y-auto ${isModal ? 'shadow-lg' : 'border border-[#262626]/25'}`}>

            <div className="relative rounded-l-lg overflow-hidden bg-black w-auto max-w-[55%] lg:max-w-[55%] aspect-4/5 shrink-0">
                <PublicationImages imagesPublication={publication.imagesPublication.map(img => img.image)} useBackendUrl={true} />
            </div>

            <div className="flex flex-col flex-1 min-h-0 bg-white rounded-r-lg">
                <PublicationHeader
                    publication={{
                        isAuthor: publication.isAuthor,
                        publicId: publication.publicId,
                        user: publication.user
                    }}
                    isModal={isModal}
                    onCloseModal={onCloseModal}
                />

                <div className="shrink-0 max-h-40 overflow-y-auto px-4 py-2 lg:py-4 border-b border-[#262626]/25">
                    <PublicationContent publication={{
                        isAuthor: publication.isAuthor,
                        user: publication.user,
                        content: publication.content,
                        createdAt: publication.createdAt
                    }}
                    />
                </div>

                <PublicationComents
                    publication={{
                        isAuthor: publication.isAuthor,
                        publicId: publication.publicId,
                        hideComments: publication.hideComments
                    }}
                    onReply={setReplyTo}
                    isDesktopDetails={true}
                    isModal={isModal}
                    onCloseModal={onCloseModal}
                    scrollToTopRef={scrollToTopRef}
                />

                <div className="shrink-0">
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
                        isDesktopDetails={true}
                        isModal={isModal}
                        onCloseModal={onCloseModal}
                    />

                    {!publication.hideComments && (
                        <CommentInput
                            publicationPublicId={publication.publicId}
                            replyTo={replyTo}
                            clearReply={() => setReplyTo(null)}
                            scrollToTopRef={scrollToTopRef}
                        />
                    )}

                </div>

            </div>
        </div>
    )
}