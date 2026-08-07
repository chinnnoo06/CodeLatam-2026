"use client"

import { ArrowLeftIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { useLockBodyScroll } from '@/hooks/ui/useLockBodyScroll'
import { motion } from "framer-motion"
import { useDraggableModal } from '@/hooks/ui/useDraggableModal'
import { useIsDesktop } from '@/hooks/ui/useIsDesktop'
import { createPortal } from 'react-dom'

type ResponsiveModalProps = {
  children: React.ReactNode
  title: string
  isModal?: boolean
  isOpen: boolean
  onClose: () => void
}

export const ResponsiveModal = ({ children, title, isModal = false, isOpen, onClose }: ResponsiveModalProps) => {
  useLockBodyScroll(isOpen)
  const { y, controls, handleDrag, handleDragEnd } = useDraggableModal(onClose)
  const isDesktop = useIsDesktop()

  if (typeof window === "undefined") return null

  if (isDesktop === null) return null

  const modalContent = (
    <div className={`fixed inset-0 z-50 ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`} onClick={onClose}>

      <div className={`absolute inset-0 backdrop-blur-sm transition-opacity duration-300 ${isModal ? 'bg-black/20' : 'bg-black/40'} 
      ${isOpen ? 'opacity-100' : 'opacity-0'}`} />

      <div className="flex lg:items-center lg:justify-center w-full h-full">

        {isDesktop ? (
          <div className={`relative max-w-3xl w-full rounded-lg shadow-2xl bg-white transition-all duration-300 ease-out origin-center
                ${isOpen ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-2 pointer-events-none"}`}

            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-5 border-b border-[#262626]/25 rounded-t-xl">
              <h3 className="text-lg font-medium text-center">
                {title}
              </h3>

              <button
                onClick={onClose}
                className="hover:text-[#F2A922] transition-colors duration-300 cursor-pointer"
              >
                <XMarkIcon className="w-5 h-5 lg:w-6 lg:h-6 stroke-2" />
              </button>
            </div>

            <div className="h-140 flex flex-col">
              {children}
            </div>
          </div>
        ) : (
          <motion.div
            drag="y"
            dragControls={controls}
            dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }}
            style={{ y }}
            onDrag={handleDrag}
            onDragEnd={handleDragEnd}
            className={`relative w-full h-[75dvh] bg-white border border-[#262626]/25 flex flex-col rounded-t-2xl mt-auto shadow-2xl
               transition-transform duration-300 ease-out ${isOpen ? "translate-y-0" : "translate-y-full"}`}
            onClick={(e) => e.stopPropagation()}
          >

            <div
              className="flex justify-center pt-2 cursor-grab active:cursor-grabbing"
              onPointerDown={(e) => controls.start(e)}
            >
              <div className="w-10 h-1 bg-[#262626]/50 rounded-full" />
            </div>

            <div className="relative flex items-center justify-center px-5 py-5 border-b border-[#262626]/25 rounded-t-xl">
              <h3 className="text-base font-medium text-center">
                {title}
              </h3>
            </div>

            <div className="flex-1 min-h-0">
              {children}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )

  return createPortal(
    modalContent,
    document.body
  )
}