"use client"

import { ModalTrigger } from '@/components/ui/ModalTrigger'
import { EllipsisHorizontalIcon } from '@heroicons/react/24/outline'
import { useEffect } from 'react'
import { ProfileOptionsModal } from './ProfileOptionsModal'
import Image from 'next/image'
import { FollowButton } from './follow/FollowButton'
import { primaryButton } from '@/utils/styles/button'
import { ResponsiveModal } from '@/components/ui/ResponsiveModal'
import { Followers } from './follow/Followers'
import { Following } from './follow/Following'
import { Link } from '@/lib/I18n/navigation'
import { useProfileStatsStore } from '@/stores/profileStatsStore'
import { CandidateProfile, CompanyProfile, ProfileStasts } from '@/schemas/profile/profile.schema'
import { FollowStatus } from '@/schemas/social/follow/follow.schema'

type ProfileHeaderBaseProps = {
    profileUser: CandidateProfile['user'] | CompanyProfile['user'],
    isOwner?: boolean
    stats: ProfileStasts
    followStatus: FollowStatus
    photoUrl: string
    name: string
    username: string

    children?: React.ReactNode          // info debajo del nombre (ej: universidad / sector)
    description?: React.ReactNode       // aboutMe / description
    actionsRight?: React.ReactNode      // links (github, web, cv, etc.)
}

export const ProfileHeaderBase = ({
    profileUser,
    isOwner = false,
    stats,
    followStatus,
    photoUrl,
    name,
    username,
    children,
    description,
    actionsRight,
}: ProfileHeaderBaseProps) => {

    const profileStats = useProfileStatsStore(store => store.profileStats)
    const setProfileStats = useProfileStatsStore(store => store.setProfileStats)

    useEffect(() => {
        setProfileStats(stats)
    }, [profileUser.publicId])

    return (
        <div className="relative p-5">

            <ModalTrigger
                renderTrigger={(onOpen) => (
                    <button
                        className="absolute top-5 right-5 text-[#262626]/75 hover:text-[#F2A922] transition-colors duration-300 cursor-pointer"
                        onClick={onOpen}
                    >
                        <EllipsisHorizontalIcon className="w-5 h-5 lg:w-6 lg:h-6" />
                    </button>
                )}
            >
                {(onClose, isOpen) => (
                    <ProfileOptionsModal
                        isOpen={isOpen}
                        onClose={onClose}
                        profileUser={profileUser}
                        isOwner={isOwner}
                    />
                )}
            </ModalTrigger>

            <div className="flex flex-col">

                <div className="flex flex-col sm:flex-row sm:items-center gap-5">

                    <div className="flex justify-center sm:justify-start">
                        <Image
                            width={100}
                            height={100}
                            src={photoUrl}
                            alt="Foto de Perfil"
                            priority
                            className="w-25 h-25 lg:w-30 lg:h-30 rounded-full object-cover border border-white shadow-sm"
                        />
                    </div>

                    <div className="flex-1">
                        <div>
                            <p className="text-sm lg:text-base text-center sm:text-left font-medium text-[#262626]/75">
                                @{username}
                            </p>

                            <h3 className="text-xl lg:text-2xl text-center sm:text-left font-semibold text-[#262626]">
                                {name}
                            </h3>

                            {children}
                        </div>

                        <div className="flex justify-center sm:justify-start gap-5 mt-5">
                            <Link href={'?show=publications'} className="flex flex-col smallMedium:flex-row gap-0 smallMedium:gap-1 sm:gap-2 text-sm lg:text-base text-center">
                                <span className="font-semibold text-[#262626]">
                                    {profileStats.publicationsCount}
                                </span>
                                <span className="text-[#262626]/75">publicaciones</span>
                            </Link>

                            <ModalTrigger
                                renderTrigger={(onOpen) => (
                                    <div onClick={onOpen} className="flex flex-col smallMedium:flex-row gap-0 smallMedium:gap-1 sm:gap-2 text-sm lg:text-base group hover:cursor-pointer text-center">
                                        <span className="font-semibold text-[#262626] group-hover:text-[#F2A922] transition-colors">
                                            {profileStats.followersCount}
                                        </span>
                                        <span className="text-[#262626]/75 group-hover:text-[#F2A922] transition-colors">seguidores</span>
                                    </div>
                                )}
                            >
                                {(onClose, isOpen) => (
                                    <ResponsiveModal title="Seguidores" isOpen={isOpen} onClose={onClose}>
                                        <Followers publicId={profileUser.publicId} isOwner={isOwner} />
                                    </ResponsiveModal>
                                )}
                            </ModalTrigger>

                            <ModalTrigger
                                renderTrigger={(onOpen) => (
                                    <div onClick={onOpen} className="flex flex-col smallMedium:flex-row gap-0 smallMedium:gap-1 sm:gap-2 text-sm lg:text-base group hover:cursor-pointer text-center">
                                        <span className="font-semibold text-[#262626] group-hover:text-[#F2A922] transition-colors">
                                            {profileStats.followingCount}
                                        </span>
                                        <span className="text-[#262626]/75 group-hover:text-[#F2A922] transition-colors">siguiendo</span>
                                    </div>
                                )}
                            >
                                {(onClose, isOpen) => (
                                    <ResponsiveModal title="Siguiendo" isOpen={isOpen} onClose={onClose}>
                                        <Following publicId={profileUser.publicId} isOwner={isOwner} />
                                    </ResponsiveModal>
                                )}
                            </ModalTrigger>
                        </div>
                    </div>
                </div>

                <div className="flex flex-col mt-5 gap-5">

                    {description && (
                        <div className="text-[#262626]/75 text-sm lg:text-base leading-relaxed text-center sm:text-justify">
                            {description}
                        </div>
                    )}

                    <div className="flex flex-col sm:flex-row justify-between items-center gap-5">

                        <div className="order-2 sm:order-1 w-full sm:max-w-100">
                            {isOwner ? (
                                <Link
                                    href={`/settings/profile`}
                                    className={`${primaryButton} w-full sm:w-50 justify-center`}
                                >
                                    Editar Perfil
                                </Link>
                            ) : (
                                <div className="flex gap-5 w-full">
                                    <FollowButton
                                        publicId={profileUser.publicId}
                                        followStatus={followStatus}
                                        changeFollowers={true}
                                        userName={profileUser.userName}
                                    />
                                    <Link href={`/messages/${profileUser.publicId}`} className={`${primaryButton} flex-1 justify-center`}>
                                        Mensaje
                                    </Link>
                                </div>
                            )}
                        </div>

                        {actionsRight && (
                            <div className="order-1 sm:order-2 flex gap-5">
                                {actionsRight}
                            </div>
                        )}
                    </div>
                </div>
            </div>

        </div>
    )
}