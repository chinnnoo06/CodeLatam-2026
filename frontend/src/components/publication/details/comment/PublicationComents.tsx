import { Spinner } from "@/components/ui/Spinner"
import { useCallback, useEffect, useRef } from "react"
import { ParentCommentItem } from "./ParentCommentItem"
import { useGetParentComments } from "@/hooks/publication/comments/useGetParrentComments"
import { Publication } from "@/schemas/publication/publication.schema"

type PublicationComentsProps = {
    publication: {
        publicId: Publication['publicId']
        isAuthor: Publication['isAuthor']
        hideComments: Publication['hideComments']
    }
    onReply: React.Dispatch<React.SetStateAction<{
        parentId: number
        replyToId: number
        username: string
    } | null>>
    isDesktopDetails?: boolean
    isModal?: boolean
    onCloseModal?: () => void
    scrollToTopRef: React.MutableRefObject<() => void>
}

export const PublicationComents = ({
    publication, onReply, isDesktopDetails = false, isModal = false, onCloseModal, scrollToTopRef,
}: PublicationComentsProps) => {
    const internalScrollRef = useRef<HTMLDivElement>(null)

    const { parentComments, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useGetParentComments({ publicationPublicId: publication.publicId, enabled: !publication.hideComments })

    const scrollToTop = useCallback(() => {
        internalScrollRef.current?.scrollTo({ top: 0, behavior: "smooth" })
    }, [internalScrollRef])

    useEffect(() => {
        scrollToTopRef.current = scrollToTop
    }, [scrollToTop, scrollToTopRef])

    useEffect(() => {
        const container = internalScrollRef.current

        if (!container) return

        const hasScroll = container.scrollHeight > container.clientHeight

        if (!hasScroll && hasNextPage && !isFetchingNextPage) {
            fetchNextPage()
        }
    }, [parentComments.length, hasNextPage, isFetchingNextPage, fetchNextPage])

    const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
        const { scrollTop, scrollHeight, clientHeight } = e.currentTarget

        const isNearBottom = scrollTop + clientHeight >= scrollHeight - 50

        if (!hasNextPage || isFetchingNextPage) return

        if (isNearBottom) fetchNextPage()
    }

    return (
        <div
            ref={internalScrollRef}
            onScroll={handleScroll}
            className={`flex-1 overflow-y-auto min-h-0 h-full p-4 ${isDesktopDetails && ' border-b border-[#262626]/25'}`}
        >
            {publication.hideComments ? (
                <div className="h-full flex justify-center items-center text-[#262626]/75 text-xs lg:text-sm py-4">
                    Los comentarios están desactivados
                </div>
            ) : (
                <>
                    {isLoading ? <Spinner dotSize="w-2.5 h-2.5 lg:w-3 lg:h-3" /> : (
                        <>
                            {parentComments.length ? (
                                <div className="flex flex-col gap-4">
                                    {parentComments.map(parentComment => (
                                        <ParentCommentItem
                                            key={parentComment.id}
                                            publicationPublicId={publication.publicId}
                                            parentComment={parentComment}
                                            isPublicationAuthor={publication.isAuthor}
                                            onReply={onReply}
                                            isModal={isModal}
                                            onCloseModal={onCloseModal}
                                        />
                                    ))}
                                    {isFetchingNextPage && (
                                        <Spinner dotSize="w-2 h-2" />
                                    )}
                                </div>
                            ) : (
                                <div className="h-full flex justify-center items-center text-[#262626]/75 text-xs lg:text-sm py-4">
                                    No hay comentarios
                                </div>
                            )}
                        </>
                    )}
                </>
            )}
        </div>

    )
}