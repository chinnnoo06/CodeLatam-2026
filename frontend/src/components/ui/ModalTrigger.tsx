"use client"

import { useModalPresence } from "@/hooks/ui/useModalPresence"
import {  ReactNode } from "react"

type ModalTriggerProps = {
    children: (
        onClose: () => void,
        isOpen: boolean
    ) => ReactNode

    renderTrigger: (
        onOpen: () => void,
        isOpen: boolean
    ) => ReactNode
}

export const ModalTrigger = ({
    children,
    renderTrigger
}: ModalTriggerProps) => {

    const { isOpen, isRendered, openModal, closeModal } = useModalPresence()

    return (
        <>
            {renderTrigger(openModal, isOpen)}

            {isRendered && children(closeModal, isOpen)}
        </>
    )
}