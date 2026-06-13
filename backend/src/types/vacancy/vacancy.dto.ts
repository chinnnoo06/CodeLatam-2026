import { CursorPaginationQuery } from "../common/common.dto"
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

export type getCompanyProfileVacanciesQuery = CursorPaginationQuery & {
    status?: SimpleStatus,
}
