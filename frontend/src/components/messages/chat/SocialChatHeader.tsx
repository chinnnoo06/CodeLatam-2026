"use client"

import { ModalTrigger } from "@/components/ui/ModalTrigger"
import { UserInfo } from "@/components/ui/UserInfo"
import { Link } from "@/lib/I18n/navigation"
import { User } from "@/schemas/user/user.schema"
import { ArrowLeftIcon, EllipsisHorizontalIcon } from "@heroicons/react/24/outline"
import { SocialChatOptionsModal } from "./SocialChatOptionsModal"
import { SocialChat } from "@/schemas/social/socialChat/socialChat.schema"

type SocialChatHeaderProps = {
    user: Omit<User, 'id'>
    chatId: SocialChat['id']
    onBack?: () => void
}

export const SocialChatHeader = ({ user, chatId, onBack }: SocialChatHeaderProps) => {
    // Ver SocialChatView: el onBack solo llega desde el widget, que va más angosto.
    const isWidget = !!onBack

    return (
        <div className={`flex items-center justify-between gap-5 py-5 border-b border-[#262626]/25 ${isWidget ? 'px-2.5' : 'px-5'}`}>
            <UserInfo user={user} isOwner={false} />

            <div className="flex gap-5 items-center">
                
                {onBack ? (
                    <button
                        type="button"
                        onClick={onBack}
                        className="text-[#262626]/75 hover:text-[#F2A922] transition-colors duration-300 cursor-pointer"
                    >
                        <ArrowLeftIcon className="w-4 h-4 lg:w-5 lg:h-5" />
                    </button>
                ) : (
                    <Link
                        href={'/messages'}
                        className="hover:text-[#F2A922] transition-colors duration-300 cursor-pointer"
                    >
                        <ArrowLeftIcon className="w-4 h-4 lg:w-5 lg:h-5" />
                    </Link>
                )}
                <ModalTrigger
                    renderTrigger={(onOpen) => (
                        <button
                            className="text-[#262626]/75 hover:text-[#F2A922] transition-colors duration-300 cursor-pointer"
                            onClick={onOpen}
                        >
                            <EllipsisHorizontalIcon className="w-5 h-5 lg:w-6 lg:h-6 " />
                        </button>
                    )}
                >
                    {(onClose, isOpen) => (
                        <SocialChatOptionsModal chatId={chatId} isOpen={isOpen} onClose={onClose} />
                    )}
                </ModalTrigger>

            </div>
        </div>
    )
}
