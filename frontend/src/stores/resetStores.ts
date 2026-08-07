import { useAddVacancyFormStore } from "./addVacancyFormStore"
import { useAuthStore } from "./authStore"
import { useProfileStatsStore } from "./profileStatsStore"
import { usePublicationInteractionStore } from "./publicationInteractionStore"
import { useRegisterCandidateFormStore } from "./registerCandidateFormStore"
import { useRegisterCompanyFormStore } from "./registerCompanyFormStore"
import { useVacancyInteractionStore } from "./vacancyInteractionStore"
import { useCommentReplyStore } from "./commentReplyStore"
import { useCommentInteractionStore } from "./commentInteractionStore"

export const resetAllStores = () => {
  useAuthStore.getState().clearUser()
  useRegisterCandidateFormStore.getState().clearRegisterCandidate()
  useRegisterCompanyFormStore.getState().clearRegisterCompany()
  useAddVacancyFormStore.getState().clearRegisterVacancy()
  useProfileStatsStore.getState().clearProfileStats()
  usePublicationInteractionStore.getState().clearPublicationInteractions()
  useCommentInteractionStore.getState().clearCommentInteractions()
  useCommentReplyStore.getState().clearCommentReplies()
  useVacancyInteractionStore.getState().clearVacancyInteractions()
  useCommentReplyStore.getState().clearCommentReplies()
}