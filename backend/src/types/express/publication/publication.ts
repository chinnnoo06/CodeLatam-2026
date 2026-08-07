import Publication from "../../../models/publication/Publication"
import { UserPayload } from "../../user/user.type"
import { Req } from "../common"

export interface RequestWithUserAndPublication<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Req<P, ResB, ReqB, Q> {
    user: UserPayload,
    publication: Publication
}
