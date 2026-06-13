import { Request } from "express"
import Candidate from "../../models/Candidate"
import Company from "../../models/Company"
import WorkExperience from "../../models/WorkExperience"
import ExperienceProject from "../../models/ExperienceProject"
import Publication from "../../models/Publication"
import Comment from "../../models/Comment"
import Vacancy from "../../models/Vacancy"
import VacancyApplication from "../../models/VacancyApplication"
import ApplicationChat from "../../models/ApplicationChat"
import ApplicationMessage from "../../models/ApplicationMessage"
import { UserPayload } from "../user/user.type"

type Req<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> = Request<P, ResB, ReqB, Q>

export interface RequestWithUser<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Req<P, ResB, ReqB, Q> {
    user: UserPayload
}

export interface RequestWithCandidate<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Req<P, ResB, ReqB, Q> {
    candidate: Candidate
}

export interface RequestWithCompany<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Req<P, ResB, ReqB, Q> {
    company: Company
}

export interface RequestWithWorkExperience<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Req<P, ResB, ReqB, Q> {
    workExperience: WorkExperience
}

export interface RequestWithCandidateAndWorkExperience<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Request<P, ResB, ReqB, Q> {
    candidate: Candidate
    workExperience: WorkExperience
}

export interface RequestWithWorkExperienceAndProject<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Request<P, ResB, ReqB, Q> {
    workExperience: WorkExperience
    experienceProject: ExperienceProject
}

export interface RequestWithUserAndTargetFollowUser<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Req<P, ResB, ReqB, Q> {
    user: UserPayload,
    targetFollowUser: UserPayload
}

export interface RequestWithUserAndPublication<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Request<P, ResB, ReqB, Q> {
    user: UserPayload,
    publication: Publication
}

export interface RequestWithUserAndComment<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Request<P, ResB, ReqB, Q> {
    user: UserPayload,
    comment: Comment
}

export interface RequestWithUserAndPublicationAndComment<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Request<P, ResB, ReqB, Q> {
    user: UserPayload,
    publication: Publication
    comment: Comment
}

export interface RequestWithCompanyAndVacancy<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Request<P, ResB, ReqB, Q> {
    company: Company,
    vacancy: Vacancy
}

export interface RequestWithCandidateAndVacancy<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Request<P, ResB, ReqB, Q> {
    candidate: Candidate
    vacancy: Vacancy
}

export interface RequestWithUserAndVacancy<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Request<P, ResB, ReqB, Q> {
    user: UserPayload,
    vacancy: Vacancy
}

export interface RequestWithVacancyAndVacancyApplication<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Request<P, ResB, ReqB, Q> {
    vacancy: Vacancy,
    vacancyApplication: VacancyApplication
}

export interface RequestWithUserAndVacancyApplication<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Request<P, ResB, ReqB, Q> {
    user: UserPayload,
    vacancyApplication: VacancyApplication
}

export interface RequestWithCompanyAndVacancyAndVacancyApplication<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Request<P, ResB, ReqB, Q> {
    company: Company,
    vacancy: Vacancy,
    vacancyApplication: VacancyApplication
}

export interface RequestWithVacancyApplicationAndApplicationChat<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Request<P, ResB, ReqB, Q> {
    vacancyApplication: VacancyApplication,
    applicationChat: ApplicationChat
}

export interface RequestWithVacancyAndVacancyApplicationAndApplicationChat<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Request<P, ResB, ReqB, Q> {
    vacancy: Vacancy,
    vacancyApplication: VacancyApplication
    applicationChat: ApplicationChat
}

export interface RequestWithUserAndApplicationChat<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Request<P, ResB, ReqB, Q> {
    user: UserPayload,
    applicationChat: ApplicationChat
}

export interface RequestWithUserAndApplicationChatAndMessage<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Request<P, ResB, ReqB, Q> {
    user: UserPayload,
    applicationChat: ApplicationChat,
    applicationMessage: ApplicationMessage
}