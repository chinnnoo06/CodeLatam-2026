import { useAuthStore } from "@/stores/authStore"

export const useGetCurrentUserId = () => {
    const user = useAuthStore(store => store.user)

    if (!user) {
        throw new Error("No authenticated user found")
    }

    return user.id
}