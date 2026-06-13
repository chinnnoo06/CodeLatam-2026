import { VacancyInList } from "@/schemas/vacancy/vacancy.schema"
import { getFavoriteVacanciesService } from "@/services/client/vacancy.service"
import { useInfiniteQuery } from "@tanstack/react-query"

export const useGetFavoriteVacancies = () => {
    const query = useInfiniteQuery({
        queryKey: ['favoriteVacancies'],
        initialPageParam: null as number | null,
        queryFn: async ({ pageParam }) => {
            const data = await getFavoriteVacanciesService(pageParam)

            return data
        },
        getNextPageParam: (lastPage) => lastPage.hasMore ? lastPage.nextCursor : undefined,
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000
    })

    const vacancies: VacancyInList[] = query.data?.pages.flatMap(page => page.vacancies) || []

    return {
        ...query,
        vacancies
    }
}
