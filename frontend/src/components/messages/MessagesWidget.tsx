"use client"

import { NonAdminUserRole } from '@/schemas/enums.schema'
import { UnreadCount } from '@/schemas/common/common.schema'
import { SocialChatPreview } from '@/schemas/social/socialChat/socialChat.schema'
import { getProfilePhotoUrl } from '@/utils/media'
import { ChevronUpIcon } from '@heroicons/react/24/outline'
import { AnimatePresence, motion } from 'framer-motion'
import Image from 'next/image'
import { useState } from 'react'
import { Spinner } from '../ui/Spinner'
import { SocialChatView } from './chat/SocialChatView'
import { SocialChatsList } from './list/SocialChatsList'
import { usePathname } from '@/lib/I18n/navigation'
import { useGetUnreadSocialChatsCount } from '@/hooks/social/socialChat/useGetUnreadSocialChatsCount'
import { UnreadBadge } from '../ui/UnreadBadge'
import { useGetSocialChat } from '@/hooks/social/socialChat/useGetSocialChat'
import { widgetExpandMotion } from '@/utils/motion'
import { UserAvatar } from '@/schemas/user/user.schema'

type MessagesWidgetProps = UserAvatar & {
    initialUnreadCount: UnreadCount
}

export const MessagesWidget = ({ initialUnreadCount, profilePhoto, role }: MessagesWidgetProps) => {
    const pathname = usePathname()


    const [isOpen, setIsOpen] = useState(false)
    const [selectedPublicId, setSelectedPublicId] = useState<string | null>(null)

    const { unreadCount } = useGetUnreadSocialChatsCount({ initialData: initialUnreadCount })

    const { data: selectedChat, isLoading: isLoadingChat } = useGetSocialChat({
        publicId: selectedPublicId,
        enabled: !!selectedPublicId,
    })

    if (pathname.startsWith("/messages")) return null

    return (
        <div
            className="fixed hidden lg:flex flex-col bottom-5 right-5 z-20 bg-white rounded-lg shadow-[0_0_15px_-3px_rgba(0,0,0,0.1),0_0_6px_-2px_rgba(0,0,0,0.12)] overflow-hidden transition-all duration-300 ease-out w-72"
        >
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`group flex items-center justify-between w-full cursor-pointer px-2.5 transition-colors hover:bg-[#262626]/5 ${isOpen ? 'py-3.5 border-b border-[#262626]/25' : 'py-3'}`}
            >
                <div className="flex items-center gap-3 min-w-0">
                    <div className="relative shrink-0">
                        <Image
                            width={100}
                            height={100}
                            src={getProfilePhotoUrl(profilePhoto, role)}
                            alt='Foto de Perfil'
                            className="w-10 h-10 rounded-full object-cover"
                            priority
                        />
                        <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 ring-2 ring-white" />
                    </div>

                    <div className="flex flex-col min-w-0 text-left">
                        <p className="text-sm font-medium text-[#262626]/75 truncate leading-tight">
                            Mis Mensajes
                        </p>
                        <p className="text-xs text-[#262626]/75 truncate leading-tight mt-0.5">
                            {unreadCount > 0
                                ? `${unreadCount} chats sin leer`
                                : 'Estás al día'}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                    <UnreadBadge count={unreadCount} />

                    <ChevronUpIcon className={`w-4.5 h-4.5 stroke-2 text-[#262626]/75 transition-transform duration-300 group-hover:text-[#F2A922] ${isOpen ? 'rotate-0' : 'rotate-180'}`} />
                </div>
            </button>

            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        key="messages-widget-body"
                        {...widgetExpandMotion}
                        className="bg-white overflow-hidden"
                    >
                        <div className="h-[60vh] overflow-hidden">
                            {selectedChat ? (
                                <SocialChatView socialChat={selectedChat} onBack={() => setSelectedPublicId(null)} />
                            ) : isLoadingChat ? (
                                <div className="flex h-full items-center justify-center">
                                    <Spinner dotSize="w-2.5 h-2.5 lg:w-3 lg:h-3" />
                                </div>
                            ) : (
                                <SocialChatsList onSelectChat={(chat: SocialChatPreview) => setSelectedPublicId(chat.otherUser.publicId)} />
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
