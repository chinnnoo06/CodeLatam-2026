import { UserPayload } from "../../user/user.type"
import { Req } from "../common"

export interface RequestWithUserAndTargetFollowUser<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Req<P, ResB, ReqB, Q> {
    user: UserPayload,
    targetFollowUser: UserPayload
}
