import { RefObject } from "react"
import { AuthModalContent } from "./AuthModalContent"
import { motion } from "framer-motion"
import { useLockBodyScroll } from "@/hooks/ui/useLockBodyScroll"
import { useDraggableModal } from "@/hooks/ui/useDraggableModal"

type AuthModalProps = {
    open: boolean
    toggleMenu: () => void
    mobileModalRef: RefObject<HTMLDivElement | null>
}

export const AuthModal = ({
    open,
    toggleMenu,
    mobileModalRef
}: AuthModalProps) => {

    useLockBodyScroll(open)
    const { y, controls, handleDrag, handleDragEnd } = useDraggableModal(toggleMenu)

    return (
        <>
            <div className={`
                    lg:hidden fixed inset-0 z-40 bg-black/40 backdrop-blur-sm
                    transition-opacity duration-300
                    ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
                `}
                onClick={toggleMenu}
            />

            {/* Mobile */}
            <div className={`
                    lg:hidden
                    fixed bottom-0 left-0 right-0 z-50 
                    transition-transform duration-300 ease-out
                    ${open ? "translate-y-0" : "translate-y-full"}
                `}
            >
                <motion.div
                    ref={mobileModalRef}
                    drag="y"
                    dragControls={controls}
                    dragListener={false}
                    dragConstraints={{ top: 0, bottom: 0 }}
                    style={{ y }}
                    onDrag={handleDrag}
                    onDragEnd={handleDragEnd}
                    onClick={(e) => e.stopPropagation()}
                    className="relative bg-[#262626] border-t border-white/25 rounded-t-2xl px-4 pb-4"
                >

                    <div className="flex justify-center pt-2 cursor-grab active:cursor-grabbing"
                        onPointerDown={(e) => controls.start(e)}
                    >
                        <div className="w-10 h-1 bg-white/20 rounded-full mx-auto" onPointerDown={(e) => controls.start(e)} />
                    </div>

                    <div className="flex flex-col gap-4 pt-4">
                        <AuthModalContent toggleMenu={toggleMenu} />
                    </div>
                </motion.div>
            </div>
        </>
    )
}