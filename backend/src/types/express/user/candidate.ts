import Candidate from "../../../models/user/candidate/Candidate"
import WorkExperience from "../../../models/user/candidate/WorkExperience"
import ExperienceProject from "../../../models/user/candidate/ExperienceProject"
import { Req } from "../common"

export interface RequestWithCandidate<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Req<P, ResB, ReqB, Q> {
    candidate: Candidate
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
> extends Req<P, ResB, ReqB, Q> {
    candidate: Candidate
    workExperience: WorkExperience
}

export interface RequestWithWorkExperienceAndProject<
    P = {},
    ResB = unknown,
    ReqB = unknown,
    Q = {}
> extends Req<P, ResB, ReqB, Q> {
    workExperience: WorkExperience
    experienceProject: ExperienceProject
}
