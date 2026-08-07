import SearchHistory from "../../../models/social/SearchHistory"
import { UserPayload } from "../../user/user.type"
import { Req } from "../common"

export interface RequestWithUserAndTargetResultUser<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Req<P, ResB, ReqB, Q> {
    user: UserPayload,
    targetResultUser: UserPayload
}