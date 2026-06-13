"use client"

import { ModalTrigger } from '@/components/ui/ModalTrigger'
import { getProfilePhotoUrl } from '@/utils/media'
import { CheckBadgeIcon, EllipsisHorizontalIcon } from '@heroicons/react/24/outline'
import Image from 'next/image'
import { useEffect } from 'react'
import { useFormStatus } from '@/hooks/form/useFormStatus'
import { toggleFollowUser } from '@/actions/follow/toggle-follow-user.action'
import { toast } from 'react-toastify'
import { PublicationOptionsModal } from './PublicationOptionsModal'
import { useRouter } from '@/lib/I18n/navigation'
import { useProfileStatsStore } from '@/stores/profileStatsStore'
import { Publication } from '@/schemas/publication/publication.schema'

type PublicationHeaderProps = {
    publication: {
        isAuthor: Publication['isAuthor']
        publicId: Publication['publicId']
        user: Publication['user']
    }
    isModal?: boolean
    onCloseModal?: () => void
}

export const PublicationHeader = ({ publication, isModal = false, onCloseModal }: PublicationHeaderProps) => {
    const router = useRouter()
    const setIsFollowing = useProfileStatsStore(store => store.setIsFollowing)
    const getIsFollowing = useProfileStatsStore(store => store.getIsFollowing)
    const updateFollowers = useProfileStatsStore(store => store.updateFollowers)

    const { loading, startLoading, stopLoading } = useFormStatus()

    const isFollowing = getIsFollowing(publication.user.publicId)

    useEffect(() => {
        setIsFollowing(publication.user.publicId, publication.user.followStatus.isFollowing)
    }, [publication.user.publicId])

    const toggleFollowFromList = async (publicIdToUpdate: string) => {
        startLoading()

        const nextState = !getIsFollowing(publicIdToUpdate)

        setIsFollowing(publicIdToUpdate, nextState)
        updateFollowers(nextState)

        const res = await toggleFollowUser(publicIdToUpdate, nextState)

        if (res?.error) {
            setIsFollowing(publicIdToUpdate, !nextState)
            updateFollowers(!nextState)
            toast.error(res.error)
        }

        stopLoading()
    }

    const handleGoProfile = (userPublicId: string, userName: string) => {
        const url = publication.isAuthor ? '/my-profile' : `/profile/${userName}--${userPublicId}`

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
        <div className="flex justify-between items-center gap-4 px-4 py-2 lg:py-4 border-b border-[#262626]/25 ">
            <div onClick={() => handleGoProfile(publication.user.publicId, publication.user.userName)} className="flex items-center gap-2 min-w-0 cursor-pointer">
                <Image
                    width={100}
                    height={100}
                    src={getProfilePhotoUrl(
                        publication.user.profilePhoto,
                        publication.user.role,
                    )}
                    alt='Foto de Perfil'
                    className={`shrink-0 w-9 h-9 sm:w-10 sm:h-10 lg:w-11 lg:h-11 rounded-full object-cover ${publication.user.role === "company" && 'ring-2 ring-[#F2A922]'}`}
                    priority
                />
         
                <div className="flex flex-col min-w-0">
                    <div className="flex items-center gap-1 min-w-0">
                        <p title={publication.user.userName} className="truncate text-xs lg:text-sm font-medium text-[#262626]/75 leading-tight">
                            {publication.user.userName}
                        </p>

                        {publication.user.role === "company" && (
                            <CheckBadgeIcon className="w-3.5 h-3.5 text-[#F2A922] shrink-0 " />
                        )}
                    </div>
                </div>
            </div>

            <div className="flex gap-2">
                {!publication.isAuthor && !isFollowing && (
                    <button
                        disabled={loading}
                        className="shrink-0 text-[10px] lg:text-xs font-medium text-[#F2A922]  hover:font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            toggleFollowFromList(publication.user.publicId)
                        }}
                    >
                        Seguir
                    </button>
                )}
                <ModalTrigger
                    renderTrigger={(onOpen) => (
                        <button
                            className="text-[#262626]/75 hover:text-[#F2A922] transition-colors duration-200 cursor-pointer"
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
