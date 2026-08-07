import Candidate from "../../../models/user/candidate/Candidate"
import Company from "../../../models/user/Company"
import Vacancy from "../../../models/vacancy/Vacancy"
import { UserPayload } from "../../user/user.type"
import { Req } from "../common"

export interface RequestWithCompanyAndVacancy<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Req<P, ResB, ReqB, Q> {
    company: Company,
    vacancy: Vacancy
}

export interface RequestWithCandidateAndVacancy<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Req<P, ResB, ReqB, Q> {
    candidate: Candidate
    vacancy: Vacancy
}

export interface RequestWithUserAndVacancy<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Req<P, ResB, ReqB, Q> {
    user: UserPayload,
    vacancy: Vacancy
}
