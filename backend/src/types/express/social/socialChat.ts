import SocialChat from "../../../models/social/socialChat/SocialChat"
import SocialMessage from "../../../models/social/socialChat/SocialMessage"
import { UserPayload } from "../../user/user.type"
import { Req } from "../common"

export interface RequestWithUserAndTargetSocialChatUser<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Req<P, ResB, ReqB, Q> {
    user: UserPayload,
    targetSocialChatUser: UserPayload
}

export interface RequestWithUserAndSocialChat<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Req<P, ResB, ReqB, Q> {
    user: UserPayload,
    socialChat: SocialChat
}

export interface RequestWithUserAndSocialChatAndMessage<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Req<P, ResB, ReqB, Q> {
    user: UserPayload,
    socialChat: SocialChat
    socialMessage: SocialMessage
}
