import { Link } from '@/lib/I18n/navigation'
import { SocialChatPreview } from '@/schemas/social/socialChat/socialChat.schema'
import { formatChatTimestamp } from '@/utils/format'
import { getProfilePhotoUrl } from '@/utils/media'
import { CheckBadgeIcon, CheckIcon } from '@heroicons/react/24/outline'
import Image from 'next/image'

type SocialChatListItemProps = {
    chat: SocialChatPreview
    isActive: boolean
    onSelect?: (chat: SocialChatPreview) => void
    isWidget?: boolean
}

export const SocialChatListItem = ({ chat, isActive, onSelect, isWidget = false }: SocialChatListItemProps) => {
    const { otherUser, lastMessage } = chat
    const isUnread = !!lastMessage && !lastMessage.isRead && !lastMessage.isAuthor

    const className = `py-5 transition-colors border-b border-[#262626]/25 hover:bg-[#262626]/5 ${isActive && 'bg-[#262626]/10'}`

    const content = (
        <div className={`flex items-center gap-2 rounded-lg ${isWidget ? 'px-2.5' : 'px-5'}`}>
            <Image
                width={100}
                height={100}
                src={getProfilePhotoUrl(otherUser.profilePhoto, otherUser.role)}
                alt="Foto de Perfil"
                className="shrink-0 w-9 h-9 sm:w-10 sm:h-10 lg:w-11 lg:h-11 rounded-full object-cover"
                priority
            />

            <div className="flex flex-col min-w-0 flex-1">
                <div className="flex items-center gap-1 min-w-0">
                    <p title={otherUser.userName} className="truncate text-xs lg:text-sm font-medium leading-tight text-[#262626]/75">
                        {otherUser.userName}
                    </p>

                    {otherUser.role === "company" && (
                        <CheckBadgeIcon className="w-3.5 h-3.5 text-[#F2A922] shrink-0" />
                    )}

                    {lastMessage && (
                        <span className={`ml-auto shrink-0 text-[10px] lg:text-xs leading-tight ${isUnread ? "font-medium text-[#F2A922]" : "text-[#262626]/75"}`}>
                            {formatChatTimestamp(lastMessage.createdAt)}
                        </span>
                    )}
                </div>

                <div className="flex items-center gap-1 min-w-0">
                    <div className="flex gap-1 items-center">
                        {lastMessage && lastMessage.isAuthor && (
                            <CheckIcon className={`h-3 w-3 lg:w-3.5 lg:h-3.5 stroke-2 ${lastMessage.isRead ? 'text-[#F2A922]' : 'text-[#262626]/75'}`} />
                        )}
                        <p
                            title={lastMessage?.content}
                            className={`truncate text-xs lg:text-sm leading-tight flex-1 ${isUnread ? "font-medium text-[#262626]" : "text-[#262626]/75"}`}
                        >
                            {lastMessage
                                ? `${lastMessage.isAuthor ? "Tú: " : ""}${lastMessage.content}`
                                : "Inicia la conversación"}
                        </p>
                    </div>

                    {isUnread && (
                        <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-[#F2A922]" />
                    )}
                </div>
            </div>
        </div>
    )

    if (onSelect) {
        return (
            <button
                type="button"
                onClick={() => onSelect(chat)}
                className={`text-left ${className}`}
            >
                {content}
            </button>
        )
    }

    return (
        <Link
            href={`/messages/${otherUser.publicId}`}
            className={className}
        >
            {content}
        </Link>
    )
}
