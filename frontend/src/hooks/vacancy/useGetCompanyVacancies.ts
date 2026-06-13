
import { SimpleStatus } from "@/schemas/enums/status.schema"
import { VacancyInList } from "@/schemas/vacancy/vacancy.schema"
import { getCompanyVacanciesService } from "@/services/client/vacancy.service"
import { useInfiniteQuery } from "@tanstack/react-query"

type useGetCompanyVacanciesParams = {
    publicId: string,
    status?: SimpleStatus
}

export const useGetCompanyVacancies = ({ publicId, status }: useGetCompanyVacanciesParams) => {

    const query = useInfiniteQuery({
        queryKey: ['companyVacancies', publicId, status],
        initialPageParam: null as number | null,
        queryFn: async ({ pageParam }) => {
            const data = await getCompanyVacanciesService(publicId, pageParam, status)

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
