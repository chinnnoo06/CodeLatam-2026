import { getVacancyService } from '@/services/client/vacancy.service'
import { useQuery } from '@tanstack/react-query'

export const useGetVacancy = ({ publicId }: { publicId: string }) => {
    return useQuery({
        queryKey: ['vacancy', publicId],
        queryFn: () => getVacancyService(publicId),
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000
    })
}
