import { UnreadCount } from "@/schemas/common/common.schema"
import { UserAvatar } from "@/schemas/user/user.schema"

export type LoggedHeaderProps = UserAvatar & {
    initialUnreadChatsCount: UnreadCount
    initialUnreadNotificationsCount: UnreadCount
}