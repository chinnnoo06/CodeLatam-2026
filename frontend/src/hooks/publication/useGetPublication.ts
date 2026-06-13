import { getPublicationService } from "@/services/client/publication.service"
import { useQuery } from "@tanstack/react-query"

export const useGetPublication = ({ publicId }: { publicId: string }) => {
    return useQuery({
        queryKey: ['publication', publicId],
        queryFn: () => getPublicationService(publicId),
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000
    })
}