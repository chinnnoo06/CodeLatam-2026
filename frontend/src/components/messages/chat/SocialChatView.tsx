import { SocialChat } from "@/schemas/social/socialChat/socialChat.schema"
import { SocialChatHeader } from "./SocialChatHeader"
import { SocialChatMessageInput } from "./SocialChatMessageInput"
import { SocialChatMessages } from "./SocialChatMessages"

type SocialChatViewProps = {
    socialChat: SocialChat
    onBack?: () => void
}

export const SocialChatView = ({ socialChat, onBack }: SocialChatViewProps) => {
    // El widget es mucho más angosto que la página, así que va con menos padding
    // horizontal. El onBack solo existe cuando el chat vive dentro del widget.
    const isWidget = !!onBack

    return (
        <div className="h-full w-full flex flex-col">
            <SocialChatHeader user={socialChat.otherUser} chatId={socialChat.id} onBack={onBack} />

            <div className="flex-1 min-h-0 overflow-y-auto flex flex-col">
                <SocialChatMessages chatId={socialChat.id} isWidget={isWidget} />
            </div>

            <SocialChatMessageInput chatId={socialChat.id} isWidget={isWidget} />
        </div>
    )
}