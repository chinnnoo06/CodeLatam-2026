import Company from "../../../models/user/Company"
import { Req } from "../common"

export interface RequestWithCompany<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Req<P, ResB, ReqB, Q> {
    company: Company
}
