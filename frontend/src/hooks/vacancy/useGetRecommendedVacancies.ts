import { VacancyInList } from '@/schemas/vacancy/vacancy.schema'
import { getRecommendedVacanciesService } from '@/services/client/vacancy.service'
import { useInfiniteQuery } from '@tanstack/react-query'
import { useMemo } from 'react'

export const useGetRecommendedVacancies = () => {
    const query = useInfiniteQuery({
        queryKey: ['recommendedVacancies'],
        initialPageParam: null as number | null,
        queryFn: async ({ pageParam }) => {
            const data = await getRecommendedVacanciesService(pageParam)

            return data
        },
        getNextPageParam: (lastPage) => lastPage.hasMore ? lastPage.nextPage : undefined,
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000
    })

    const vacancies: VacancyInList[] = useMemo(() => {
        const allVacancies = query.data?.pages.flatMap(page => page.vacancies) ?? []

        const seen = new Set<number>()

        return allVacancies.filter(vacancy => {
            if (seen.has(vacancy.id)) return false
            seen.add(vacancy.id)
            return true
        })
    }, [query.data?.pages])

    return {
        ...query,
        vacancies
    }
}
