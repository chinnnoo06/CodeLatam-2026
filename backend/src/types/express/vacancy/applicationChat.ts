import Vacancy from "../../../models/vacancy/Vacancy"
import VacancyApplication from "../../../models/vacancy/vacancyApplication/VacancyApplication"
import ApplicationChat from "../../../models/vacancy/vacancyApplication/applicationChat/ApplicationChat"
import ApplicationMessage from "../../../models/vacancy/vacancyApplication/applicationChat/ApplicationMessage"
import { UserPayload } from "../../user/user.type"
import { Req } from "../common"

export interface RequestWithVacancyApplicationAndApplicationChat<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Req<P, ResB, ReqB, Q> {
    vacancyApplication: VacancyApplication,
    applicationChat: ApplicationChat
}

export interface RequestWithVacancyAndVacancyApplicationAndApplicationChat<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Req<P, ResB, ReqB, Q> {
    vacancy: Vacancy,
    vacancyApplication: VacancyApplication
    applicationChat: ApplicationChat
}

export interface RequestWithUserAndApplicationChat<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Req<P, ResB, ReqB, Q> {
    user: UserPayload,
    applicationChat: ApplicationChat
}

export interface RequestWithUserAndVacancyAndVacancyApplicationAndApplicationChat<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Req<P, ResB, ReqB, Q> {
    user: UserPayload,
    vacancy: Vacancy,
    vacancyApplication: VacancyApplication,
    applicationChat: ApplicationChat
}

export interface RequestWithUserAndApplicationChatAndMessage<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Req<P, ResB, ReqB, Q> {
    user: UserPayload,
    applicationChat: ApplicationChat,
    applicationMessage: ApplicationMessage
}
