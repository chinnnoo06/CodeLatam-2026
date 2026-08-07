"use client"

import { ModalTrigger } from '@/components/ui/ModalTrigger'
import { EllipsisHorizontalIcon } from '@heroicons/react/24/outline'
import { useEffect } from 'react'
import { useFormStatus } from '@/hooks/form/useFormStatus'
import { toggleFollowUser } from '@/actions/social/follow/toggle-follow-user.action'
import { toast } from 'react-toastify'
import { PublicationOptionsModal } from './PublicationOptionsModal'
import { useRouter } from '@/lib/I18n/navigation'
import { useProfileStatsStore } from '@/stores/profileStatsStore'
import { Publication } from '@/schemas/publication/publication.schema'
import { UserInfo } from '@/components/ui/UserInfo'

type PublicationHeaderProps = {
    publication: {
        isAuthor: Publication['isAuthor']
        publicId: Publication['publicId']
        user: Publication['user']
    }
    isCardDetails?: boolean,
    isModal?: boolean
    onCloseModal?: () => void
}

export const PublicationHeader = ({ publication, isCardDetails = false, isModal = false, onCloseModal }: PublicationHeaderProps) => {
    const setIsFollowing = useProfileStatsStore(store => store.setIsFollowing)
    const isFollowing = useProfileStatsStore(store => store.followingMap[publication.user.publicId])
    const updateFollowers = useProfileStatsStore(store => store.updateFollowers)

    const { loading, startLoading, stopLoading } = useFormStatus()


    useEffect(() => {
        setIsFollowing(publication.user.publicId, publication.user.followStatus.isFollowing)
    }, [publication.user.publicId])

    const toggleFollowFromList = async () => {
        startLoading()

        const nextState = !isFollowing

        setIsFollowing(publication.user.publicId, nextState)
        updateFollowers(nextState)

        const res = await toggleFollowUser(publication.user.publicId, nextState)

        if (res?.error) {
            setIsFollowing(publication.user.publicId, !nextState)
            updateFollowers(!nextState)
            toast.error(res.error)
        }

        stopLoading()
    }

    return (
        <div className={`flex justify-between items-center gap-5 px-5 py-5 ${isCardDetails && 'border-b border-[#262626]/25'}`}>
            <UserInfo user={publication.user} isOwner={publication.isAuthor} onCloseModal={onCloseModal} />

            <div className="flex gap-2">
                {!publication.isAuthor && !isFollowing && (
                    <button
                        disabled={loading}
                        className="shrink-0 text-[10px] lg:text-xs font-medium text-[#F2A922]  hover:font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            toggleFollowFromList()
                        }}
                    >
                        Seguir
                    </button>
                )}
                <ModalTrigger
                    renderTrigger={(onOpen) => (
                        <button
                            className="text-[#262626]/75 hover:text-[#F2A922] transition-colors duration-300 cursor-pointer"
                            onClick={onOpen}
                        >
                            <EllipsisHorizontalIcon className="w-5 h-5 lg:w-6 lg:h-6 " />
                        </button>
                    )}
                >
                    {(onClose, isOpen) => (
                        <PublicationOptionsModal
                            isAuthor={publication.isAuthor}
                            userPublicId={publication.user.publicId}
                            publicationPublicId={publication.publicId}
                            isModal={isModal}
                            isOpen={isOpen}
                            onClose={onClose}
                            onCloseModal={onCloseModal}
                        />
                    )}
                </ModalTrigger>
            </div>
        </div>

    )
}
