"use client"

import { useEffect, useState } from "react"

type UseModalPresenceFromStateProps = {
    isOpen: boolean
    animationDuration?: number
}

export const useModalPresenceFromState = ({ isOpen, animationDuration = 300 }: UseModalPresenceFromStateProps) => {
    const [isRendered, setIsRendered] = useState(isOpen)
    const [isVisible, setIsVisible] = useState(false)

    // Montaje / desmontaje según el estado del store
    useEffect(() => {
        if (isOpen) {
            setIsRendered(true)   // montar (en estado cerrado, opacity-0)
            return
        }

        // cerrar: animar salida y desmontar tras la animación
        setIsVisible(false)
        const timeout = setTimeout(() => {
            setIsRendered(false)
        }, animationDuration)

        return () => clearTimeout(timeout)
    }, [isOpen, animationDuration])

    // Una vez montado y pintado en estado cerrado, abrir en el siguiente frame
    // (en un efecto aparte para garantizar que se pinte el frame opacity-0 antes)
    useEffect(() => {
        if (!isRendered || !isOpen) return

        const raf = requestAnimationFrame(() => {
            setIsVisible(true)
        })

        return () => cancelAnimationFrame(raf)
    }, [isRendered, isOpen])

    return { isRendered, isVisible }
}