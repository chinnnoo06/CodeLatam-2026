import Company from "../../../models/user/Company"
import Vacancy from "../../../models/vacancy/Vacancy"
import VacancyApplication from "../../../models/vacancy/vacancyApplication/VacancyApplication"
import { UserPayload } from "../../user/user.type"
import { Req } from "../common"

export interface RequestWithVacancyAndVacancyApplication<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Req<P, ResB, ReqB, Q> {
    vacancy: Vacancy,
    vacancyApplication: VacancyApplication
}

export interface RequestWithUserAndVacancyApplication<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Req<P, ResB, ReqB, Q> {
    user: UserPayload,
    vacancyApplication: VacancyApplication
}

export interface RequestWithCompanyAndVacancyAndVacancyApplication<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Req<P, ResB, ReqB, Q> {
    company: Company,
    vacancy: Vacancy,
    vacancyApplication: VacancyApplication
}
