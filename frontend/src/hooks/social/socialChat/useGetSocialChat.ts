import { getSocialChatService } from "@/services/client/social/socialChat.service"
import { useQuery } from "@tanstack/react-query"

type useGetSocialChatParams = {
    publicId: string | null,
    enabled: boolean
}

export const useGetSocialChat = ({ publicId, enabled }: useGetSocialChatParams) => {
    const query = useQuery({
        queryKey: ['socialChat', publicId],
        queryFn: () => getSocialChatService(publicId!),
        enabled: !!publicId && enabled,
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000
    })

    return query
}