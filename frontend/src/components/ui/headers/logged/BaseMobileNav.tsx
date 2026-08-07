import { BellIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { motion } from "framer-motion"
import { useLockBodyScroll } from '@/hooks/ui/useLockBodyScroll'
import { useDraggableModal } from '@/hooks/ui/useDraggableModal'
import { Link } from '@/lib/I18n/navigation'
import { useSearchModalStore } from '@/stores/useSearchModalStore'
import { UnreadBadge } from '../../UnreadBadge'

type BaseMobileNavProps = {
    children: React.ReactNode
    menuVisible: boolean
    mobileModalRef: React.RefObject<HTMLDivElement | null>
    toggleMenu: () => void
    photoUrl: string
    unreadNotificationsCount: number
}

export const BaseMobileNav = ({ children, menuVisible, mobileModalRef, toggleMenu, photoUrl, unreadNotificationsCount }: BaseMobileNavProps) => {
    useLockBodyScroll(menuVisible)
    const t = useTranslations("mobileHeaderBase")
    const openSearch = useSearchModalStore((s) => s.open)
    const { y, controls, handleDrag, handleDragEnd } = useDraggableModal(toggleMenu)

    return (
        <>
            {menuVisible && (
                <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm" onClick={toggleMenu} />
            )}

            <div className={`
                    lg:hidden
                    fixed bottom-0 left-0 right-0 z-50
                    transition-transform duration-300 ease-out
                    ${menuVisible ? "translate-y-0" : "translate-y-full"}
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
                    className="relative bg-[#262626] border-t border-white/25 rounded-t-2xl px-5 pb-5 shadow-2xl"
                    onClick={(e) => e.stopPropagation()}
                >

                    <div className="flex justify-center pt-2 cursor-grab active:cursor-grabbing"
                        onPointerDown={(e) => controls.start(e)}
                    >
                        <div className="w-10 h-1 bg-white/25 rounded-full mx-auto" onPointerDown={(e) => controls.start(e)} />
                    </div>

                    <div className="space-y-3 pt-5">

                        <div className="flex flex-col gap-1.5 w-full">

                            <button type="button" onClick={() => {
                                toggleMenu()
                                openSearch()
                            }} aria-label="Buscar usuarios"
                                className="group relative flex items-center gap-3 px-5 py-2.5 rounded-lg text-sm font-medium w-full transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2A922]/50 text-white/75 hover:text-white"
                            >
                                <span className="absolute inset-0 rounded-lg bg-white/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                                <MagnifyingGlassIcon className="relative z-10 w-5 h-5 transition-colors duration-300 stroke-2" />

                                <span className="relative z-10">
                                    {t("searchUsers")}
                                </span>
                            </button>

                            <div className="border-t border-white/25 my-1 w-full" />

                            <Link href="/notifications" onClick={toggleMenu}
                                className="group relative flex items-center gap-3 px-5 py-2.5 rounded-lg text-sm font-medium w-full transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2A922]/50 text-white/75 hover:text-white"
                            >
                                <span className="absolute inset-0 rounded-lg bg-white/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                                <BellIcon className="relative z-10 w-5 h-5 transition-colors duration-300 stroke-2" />

                                <span className="relative z-10">
                                    {t("notifications")}
                                </span>

                                <UnreadBadge
                                    count={unreadNotificationsCount}
                                    size="mobile"
                                    className="relative z-10"
                                />
                            </Link>

                            <div className="border-t border-white/25 my-1 w-full" />

                            <Link href='/my-profile' onClick={toggleMenu}
                                className="group relative flex items-center gap-3 px-5 py-2.5 rounded-lg text-sm font-medium w-full transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2A922]/50 text-white/75 hover:text-white"
                            >
                                <span className="absolute inset-0 rounded-lg bg-white/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                                <div className="relative z-10 flex items-center justify-center w-6 h-6 rounded-full ring-2 ring-white/15 group-hover:ring-white/50 transition-all duration-300 overflow-hidden">
                                    <Image
                                        width={100}
                                        height={100}
                                        src={photoUrl}
                                        alt='Foto de Perfil'
                                        className="w-full h-full object-cover"
                                        priority
                                    />
                                </div>

                                <span className="relative z-10">
                                    {t("myAccount")}
                                </span>
                            </Link>
                        </div>

                        <nav className="flex flex-col gap-1.5 border-t border-white/25 pt-3 mt-1">
                            {children}
                        </nav>

                    </div>
                </motion.div>

            </div >
        </>

    )
}