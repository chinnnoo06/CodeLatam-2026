import { MessagesClientWrapper } from "@/components/messages/MessagesClientWrapper";

type MessagesLayoutProps = {
    list: React.ReactNode;
    conversation: React.ReactNode;
    children: React.ReactNode;
};

export default function MessagesLayout({ list, conversation }: MessagesLayoutProps) {
    return <MessagesClientWrapper list={list} conversation={conversation} />;
}
