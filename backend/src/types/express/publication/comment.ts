import Publication from "../../../models/publication/Publication"
import Comment from "../../../models/publication/comment/Comment"
import { UserPayload } from "../../user/user.type"
import { Req } from "../common"

export interface RequestWithUserAndComment<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Req<P, ResB, ReqB, Q> {
    user: UserPayload,
    comment: Comment
}