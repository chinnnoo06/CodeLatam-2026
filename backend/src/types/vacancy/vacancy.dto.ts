import { CursorPaginationQueryParams, OffsetPaginationQueryParams } from "../common/common.dto"
import { SimpleStatus } from "../enums/commom.enum"

export type VacancyDto = {
    title: string,
    description: string,
    workingMethodId: number,
    workdayTypeId: number,
    stateId: number,
    address: string,
    limitDate: string,
    technologiesRequired: number[]
}

export type UpdateVacancyStatusDto = {
    isPaused: boolean,
}

export type UpdateVacancyLimitDateDto = {
    limitDate: string,
}

export type SearchVacanciesQueryParams = {
    workingMethodId?: string
    workdayTypeId?: string
    stateId?: string
    technologiesRequired?: string | string[]
} & OffsetPaginationQueryParams

export type GetCompanyProfileVacanciesQueryParams = CursorPaginationQueryParams & {
    status?: SimpleStatus,
}