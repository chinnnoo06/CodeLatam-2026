import { useAddVacancyFormStore } from "./addVacancyFormStore"
import { useAuthStore } from "./authStore"
import { useProfileStatsStore } from "./profileStatsStore"
import { usePublicationInteractionStore } from "./publicationInteractionStore"
import { useRegisterCandidateFormStore } from "./registerCandidateFormStore"
import { useRegisterCompanyFormStore } from "./registerCompanyFormStore"
import { useVacancyInteractionStore } from "./vacancyInteractionStore"

export const resetAllStores = () => {
  useAuthStore.getState().clearSession()
  useRegisterCandidateFormStore.getState().clearRegisterCandidate()
  useRegisterCompanyFormStore.getState().clearRegisterCompany()
  useAddVacancyFormStore.getState().clearRegisterVacancy()
  useProfileStatsStore.getState().clearProfileStats()
  usePublicationInteractionStore.getState().clearPublicationInteractions()
  useVacancyInteractionStore.getState().clearVacancyInteractions()
}