import Vacancy from "../../models/vacancy/Vacancy";
import { VacancyApplicationStatus } from "../enums/vacancy.enum";

export type VacancyInListCandidate = Partial<Vacancy> & {
    isFavorite: boolean | null;
    applicationStatus: VacancyApplicationStatus | null;
    isExpired: boolean;
};

export type VacancyRecommendationFilters = {
    allowedMethods: number[]
    requiredStateId: number | null
    allowedWorkdayTypes: number[]
    userStateId: number,
    technologiesSkillsIds: number[]
}

export type SearchVacanciesFilters = {
    workingMethodId?: number
    workdayTypeId?: number
    stateId?: number
    technologiesRequired?: number[]
}
