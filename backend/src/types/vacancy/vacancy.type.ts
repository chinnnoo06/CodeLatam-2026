import Vacancy from "../../models/Vacancy";
import { VacancyApplicationStatus } from "../enums/vacancy.enum";

export type VacancyInListCandidate = Partial<Vacancy> & {
    isFavorite: boolean | null;
    applicationStatus: VacancyApplicationStatus | null;
    isExpired: boolean;
};