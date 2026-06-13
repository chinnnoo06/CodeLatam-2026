"use client"

import { ConfirmationModal } from "@/components/ui/ConfirmationModal"
import { ModalTrigger } from "@/components/ui/ModalTrigger"
import { useFollowUser } from "@/hooks/follow/useFollowUser"
import { FollowStatus } from "@/schemas/follow/follow.schema"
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
  userName: string,
  overModal?: boolean
}

export const FollowButton = ({ publicId, followStatus, changeFollowing, changeFollowers, fontSize, isUserList = false, userName, overModal = false }: FollowButtonProps) => {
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
              onClick={onOpen}
              disabled={loading}
              className={`${primaryButton} flex-1 ${isUserList && 'w-24'}  justify-center ${fontSize && `${fontSize}`}`}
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
          onClick={handleClick}
          disabled={loading}
          className={`${secondaryButton} flex-1 ${isUserList && 'w-24'} justify-center ${fontSize && `${fontSize}`}`}
        >
          {isUserList ? ('Seguir'
          ) : <>{followStatus.isFollowedBy ? 'Seguir También' : 'Seguir'}</>}
        </button>
      )}

    </>
  )
}