"use client"

import { useSearchModalStore } from "@/stores/useSearchModalStore"
import { useModalPresenceFromState } from "@/hooks/ui/useModalPresenceFromState"
import { UserSearchModal } from "./UserSearchModal"

export const UserSearchModalRoot = () => {
    const { isOpen, close } = useSearchModalStore()
    const { isRendered, isVisible } = useModalPresenceFromState({ isOpen })

    if (!isRendered) return null

    return <UserSearchModal isVisible={isVisible} onClose={close} />

}