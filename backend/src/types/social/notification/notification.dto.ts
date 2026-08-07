import { CursorPaginationQueryParams } from "../../common/common.dto"

export type GetNotificationsQueryParams = CursorPaginationQueryParams & {
    unread?: 'true' | 'false'
}

export type UpdateCandidateNotificationPreferencesDto = {
    emailOnApplicationStatusChange: boolean
    emailOnNewSocialMessage: boolean
    emailOnNewApplicationMessage: boolean
    emailOnNewVacancyFromFollowedCompany: boolean
}

export type UpdateCompanyNotificationPreferencesDto = {
    emailOnNewApplication: boolean
    emailOnNewSocialMessage: boolean
    emailOnNewApplicationMessage: boolean
}

export type UpdateNotificationPreferencesDto = | UpdateCandidateNotificationPreferencesDto | UpdateCompanyNotificationPreferencesDto