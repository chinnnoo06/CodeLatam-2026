import VacancyApplication from "../../../../models/vacancy/vacancyApplication/VacancyApplication"

export type GetChatsUnreadStatusDto = {
    applicationIds: VacancyApplication['id'][]
}