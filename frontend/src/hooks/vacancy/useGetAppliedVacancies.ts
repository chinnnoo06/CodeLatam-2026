import { ApplicationStatus } from "@/schemas/enums.schema"
import { VacancyInList } from "@/schemas/vacancy/vacancy.schema"
import { getAppliedVacanciesService } from "@/services/client/vacancy.service"
import { useInfiniteQuery } from "@tanstack/react-query"

export const useGetAppliedVacancies = ({ status }: { status?: ApplicationStatus }) => {

    const query = useInfiniteQuery({
        queryKey: ['appliedVacancies', status],
        initialPageParam: null as number | null,
        queryFn: async ({ pageParam }) => {
            const data = await getAppliedVacanciesService(pageParam, status)

            return data
        },
        getNextPageParam: (lastPage) => lastPage.hasMore ? lastPage.nextCursor : undefined,
        // applicationStatus lo cambia la empresa, así que este lado no puede invalidarlo
        staleTime: 2.5 * 60 * 1000,
        gcTime: 5 * 60 * 1000
    })

    const vacancies: VacancyInList[] = query.data?.pages.flatMap(page => page.vacancies) || []

    return {
        ...query,
        vacancies
    }
}
