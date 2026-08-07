import { Request } from "express"

export type Req<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> = Request<P, ResB, ReqB, Q>
