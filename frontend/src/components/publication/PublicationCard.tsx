"use client"

import { PublicationProps } from './types/publication.type'
import { PublicationImages } from './details/PublicationImages'
import { PublicationHeader } from './details/PublicationHeader'
import { PublicationContent } from './details/PublicationContent'
import { PublicationActions } from './details/PublicationActions'
import { useRef } from 'react'
import { PublicationComents } from './details/comment/PublicationComents'
import { CommentsModal } from './details/comment/CommentsModal'
import { useModalPresence } from '@/hooks/ui/useModalPresence'
import { useCommentsInteraction } from '@/hooks/publication/comments/useCommentsInteraction'

export const PublicationCard = ({ publication, isModal = false, onCloseModal }: PublicationProps) => {
  const scrollToTopRef = useRef<() => void>(() => { })

  const { commentsCount, replyTo, setReplyTo } = useCommentsInteraction({
    publicationPublicId: publication.publicId
  })

  const { isOpen: isCommentsOpen, isRendered: isCommentsRendered, openModal: openComments, closeModal: closeComments } = useModalPresence()

  return (
    <>
      <div className='flex flex-col w-full'>
        <PublicationHeader
          publication={{
            isAuthor: publication.isAuthor,
            publicId: publication.publicId,
            user: publication.user
          }}
          onCloseModal={onCloseModal}
        />

        <div className="relative overflow-hidden bg-black w-full aspect-4/5">
          <PublicationImages imagesPublication={publication.imagesPublication.map(img => img.image)} useBackendUrl={true} />
        </div>
        <div className='pt-2'>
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
            onOpenComments={openComments}
            onCloseModal={onCloseModal}
          />
        </div>
        <div className={`max-h-50 overflow-y-auto px-4 ${isModal && 'pb-4'}`}>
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
          replyTo={replyTo}
          clearReply={() => setReplyTo(null)}
          scrollToTopRef={scrollToTopRef}
        >
          <PublicationComents
            publication={{
              isAuthor: publication.isAuthor,
              publicId: publication.publicId,
              hideComments: publication.hideComments
            }}
            onReply={setReplyTo}
            onCloseModal={onCloseModal}
            scrollToTopRef={scrollToTopRef}
          />
        </CommentsModal>
      )}
    </>
  )
}