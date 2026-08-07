import Notification from "../../../models/social/notification/Notification";
import { Req } from "../common";

export interface RequestWithNotification<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Req<P, ResB, ReqB, Q> {
    notification: Notification
}
