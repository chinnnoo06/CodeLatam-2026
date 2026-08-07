"use client"

import { useCallback, useEffect, useState } from "react"

type UseModalPresenceProps = {
    animationDuration?: number
}

export const useModalPresence = ({ animationDuration = 300 }: UseModalPresenceProps = {}) => {
    const [isOpen, setIsOpen] = useState(false)
    const [isRendered, setIsRendered] = useState(false)

    // Referencias estables: si cambian en cada render, los efectos que las tienen
    // como dependencia (toasts de éxito, por ejemplo) se disparan de más
    const openModal = useCallback(() => {
        setIsRendered(true)

        requestAnimationFrame(() => {
            setIsOpen(true)
        })
    }, [])

    const closeModal = useCallback(() => {
        setIsOpen(false)
    }, [])

    useEffect(() => {
        if (!isOpen && isRendered) {
            const timeout = setTimeout(() => {
                setIsRendered(false)
            }, animationDuration)

            return () => clearTimeout(timeout)
        }
    }, [isOpen, isRendered, animationDuration])

    return {
        isOpen,
        isRendered,
        openModal,
        closeModal
    }
}