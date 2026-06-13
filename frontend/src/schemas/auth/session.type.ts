import { Admin } from "../admin/admin.schema"
import { Candidate } from "../candidate/candidate.schema"
import { Company } from "../company/company.schema"

export type SessionCandidate = {
    profile: Candidate
    role: "candidate"
}

export type SessionCompany = {
    profile: Company
    role: "company"
}

export type SessionAdmin = {
    profile: Admin
    role: "admin"
}