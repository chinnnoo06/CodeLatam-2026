import { SocialChatView } from "@/components/messages/chat/SocialChatView";
import { getSocialChatsService } from "@/services/server/social/socialChat.service";

type ConversationPageProps = {
    params: Promise<{ publicId: string }>;
};

export default async function ConversationPage({ params }: ConversationPageProps) {
    const { publicId } = await params;
    const socialChat = await getSocialChatsService(publicId)

    return <SocialChatView socialChat={socialChat} />
}