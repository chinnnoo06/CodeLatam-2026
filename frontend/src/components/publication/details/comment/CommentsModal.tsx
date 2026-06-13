import { ArrowLeftIcon } from '@heroicons/react/24/outline'
import { useLockBodyScroll } from '@/hooks/ui/useLockBodyScroll'
import { CommentInput } from './CommentInput'
import { useDraggableModal } from '@/hooks/ui/useDraggableModal'
import { motion } from "framer-motion"
import { createPortal } from 'react-dom'
import { Publication } from '@/schemas/publication/publication.schema'
import { ReplyTo } from '@/schemas/publication/comments/comment.schema'

type CommentsModalProps = {
    children: React.ReactNode
    isOpen: boolean
    onClose: () => void
    publicationPublicId: Publication['publicId']
    replyTo: ReplyTo,
    clearReply: () => void
    scrollToTopRef: React.MutableRefObject<() => void>
}

export const CommentsModal = ({ children, isOpen, onClose, publicationPublicId, replyTo, clearReply, scrollToTopRef }: CommentsModalProps) => {
    useLockBodyScroll()
    const { y, controls, handleDrag, handleDragEnd } = useDraggableModal(onClose)

    if (typeof window === "undefined") return null

    const modalContent = (
        <div className={`fixed inset-0 z-100 ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`} onClick={onClose}>

            <div className={`absolute inset-0 backdrop-blur-sm bg-black/40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`} />

            <div className="flex w-full h-full">
                <motion.div
                    drag="y"
                    dragControls={controls}
                    dragListener={false}
                    dragConstraints={{ top: 0, bottom: 300 }}
                    style={{ y }}
                    onDrag={handleDrag}
                    onDragEnd={handleDragEnd}
                    className={`relative w-full h-[75dvh] bg-white border border-[#262626]/25 lg:hidden flex flex-col rounded-t-2xl mt-auto shadow-2xl
                                transition-transform duration-300 ease-out ${isOpen ? "translate-y-0" : "translate-y-full"}`}
                    onClick={(e) => e.stopPropagation()}
                >

                    <div
                        className="flex justify-center pt-2 cursor-grab active:cursor-grabbing"
                        onPointerDown={(e) => controls.start(e)}
                    >
                        <div className="w-10 h-1 bg-[#262626]/50 rounded-full" />
                    </div>

                    <div className="relative flex items-center justify-center px-4 py-4 border-b border-[#262626]/25 rounded-t-xl">

                        <button onClick={onClose} className="absolute left-4 hover:text-[#F2A922] transition-colors duration-200 cursor-pointer">
                            <ArrowLeftIcon className="w-5 h-5 lg:w-6 lg:h-6" />
                        </button>
                        <h3 className="text-base lg:text-lg font-semibold">
                            Comentarios
                        </h3>
                    </div>

                    <div className="flex-1 min-h-0 ">
                        {children}
                    </div>

                    <CommentInput
                        publicationPublicId={publicationPublicId}
                        replyTo={replyTo}
                        clearReply={clearReply}
                        scrollToTopRef={scrollToTopRef}
                    />
                </motion.div>
            </div>
        </div >
    )

    return createPortal(
        modalContent,
        document.body
    )
}