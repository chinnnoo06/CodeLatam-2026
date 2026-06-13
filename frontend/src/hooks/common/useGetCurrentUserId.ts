import { useAuthStore } from "@/stores/authStore"

export const useGetCurrentUserId = () => {
    const candidate = useAuthStore(store => store.candidate)
    const company = useAuthStore(store => store.company)

    const currentUserId =
        candidate?.user.id ??
        company?.user.id

    if (!currentUserId) {
        throw new Error("No authenticated user found")
    }

    return currentUserId
}