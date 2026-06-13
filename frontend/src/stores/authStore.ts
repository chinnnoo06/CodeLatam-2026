import { Candidate } from "@/schemas/candidate/candidate.schema"
import { Company } from "@/schemas/company/company.schema"
import { UserRole } from "@/schemas/enums/role.schema"
import { create } from "zustand"

type AuthStore = {
  candidate: Candidate | null
  company: Company | null
  role: UserRole | null

  setSession: (data: {
    user: Candidate | Company
    role: UserRole
  }) => void

  clearSession: () => void
}

export const useAuthStore = create<AuthStore>((set) => ({
  candidate: null,
  company: null,
  role: null,

  setSession: ({ user, role }) =>
    set(() => {
      if (role === "candidate") {
        return {
          candidate: user as Candidate,
          company: null,
          role: "candidate",
        }
      }

      if (role === "company") {
        return {
          company: user as Company,
          candidate: null,
          role: "company",
        }
      }

      return {
        candidate: null,
        company: null,
        role: null,
      }
    }),

  clearSession: () =>
    set({
      candidate: null,
      company: null,
      role: null,
    }),
}))