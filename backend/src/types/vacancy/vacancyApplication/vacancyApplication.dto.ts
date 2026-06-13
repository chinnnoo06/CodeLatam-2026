import VacancyApplication from "../../../models/VacancyApplication"
import { CursorPaginationQuery, CursorPaginationQWithSearchQuery } from "../../common/common.dto"
import { VacancyApplicationStatus } from "../../enums/vacancy.enum"

export type UpdateVacancyApplicationStatusDto = {
    status: VacancyApplicationStatus
}

export type GetChatsUnreadStatusDto = {
    applicationIds: VacancyApplication['id'][]
}

export type ApplicationStatusWithCursorQuery = CursorPaginationQuery & {
    status?: VacancyApplicationStatus
}

export type ApplicationStatusWithCursorAndSearchQuery = CursorPaginationQWithSearchQuery & {
    status?: VacancyApplicationStatus
}

