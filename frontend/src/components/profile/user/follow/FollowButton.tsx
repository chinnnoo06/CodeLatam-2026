"use client"

import { ConfirmationModal } from "@/components/ui/ConfirmationModal"
import { ModalTrigger } from "@/components/ui/ModalTrigger"
import { useFollowUser } from "@/hooks/social/follow/useFollowUser"
import { FollowStatus } from "@/schemas/social/follow/follow.schema"
import { primaryButton, secondaryButton } from "@/utils/styles/button"
import { useEffect } from "react"
import { toast } from "react-toastify"

type FollowButtonProps = {
  publicId: string
  followStatus: FollowStatus
  changeFollowing?: boolean
  changeFollowers?: boolean
  fontSize?: string,
  isUserList?: boolean,
  isUserCarrousel?: boolean,
  isUserSideBar?: boolean
  userName: string,
  overModal?: boolean
}

export const FollowButton = ({ publicId, followStatus, changeFollowing, changeFollowers, fontSize, isUserList = false, isUserCarrousel = false, isUserSideBar = false, userName, overModal = false }: FollowButtonProps) => {
  const { isFollowing, loading, handleClick, error } = useFollowUser({ publicId, isFollowingInitial: followStatus.isFollowing, changeFollowing, changeFollowers })

  useEffect(() => {
    if (error) toast.error(error)
  }, [error])

  return (
    <>
      {isFollowing ? (
        <ModalTrigger
          renderTrigger={(onOpen) => (
            <button
              onClick={(e) => {
                e.preventDefault()
                e.stopPropagation()
                onOpen()
              }}
              disabled={loading}
              className={`${primaryButton} flex-1 ${isUserList && 'w-28 lg:w-32'} ${isUserCarrousel && 'w-full'} justify-center ${fontSize && `${fontSize}`}`}
            >
              Siguiendo
            </button>
          )}
        >
          {(onClose) => (
            <ConfirmationModal
              title="Confirmar Acción"
              description={`¿Quieres dejar de seguir a @${userName}?`}
              onClose={onClose}
              onConfirm={async () => {
                await handleClick()
                onClose()
              }}
              overModal={overModal}
            />
          )}
        </ModalTrigger>
      ) : (
        <button
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            handleClick()
          }}
          disabled={loading}
          className={`${secondaryButton} flex-1 ${isUserList && 'w-28 lg:w-32'} ${isUserCarrousel && 'w-full'} justify-center ${fontSize && `${fontSize}`}`}
        >
          {isUserList || isUserSideBar ? ('Seguir'
          ) : <>{followStatus.isFollowedBy ? 'Seguir También' : 'Seguir'}</>}
        </button>
      )}

    </>
  )
}