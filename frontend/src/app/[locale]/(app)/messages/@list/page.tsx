import { SocialChatsList } from "@/components/messages/list/SocialChatsList";
import { getSocialChatsListService } from "@/services/server/social/socialChat.service";

export default async function MessagesListPage() {
    const socialChatListFirstLoad = await getSocialChatsListService()

    return <SocialChatsList socialChatListFirstLoad={socialChatListFirstLoad} />
}