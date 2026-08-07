import { CursorPaginationQueryParams, CursorPaginationQWithSearchQueryParams } from "../../common/common.dto"
import { VacancyApplicationStatus } from "../../enums/vacancy.enum"

export type UpdateVacancyApplicationStatusDto = {
    status: VacancyApplicationStatus
}

export type ApplicationStatusWithCursorQueryParams = CursorPaginationQueryParams & {
    status?: VacancyApplicationStatus
}

export type ApplicationStatusWithCursorAndSearchQueryParams = CursorPaginationQWithSearchQueryParams & {
    status?: VacancyApplicationStatus
}