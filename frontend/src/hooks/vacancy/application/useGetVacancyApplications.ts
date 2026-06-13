import { ApplicationStatus } from "@/schemas/enums/status.schema"
import { VacancyApplication } from "@/schemas/vacancy/application/application.schema"
import { Vacancy } from "@/schemas/vacancy/vacancy.schema"
import { getVacancyApplicationsService } from "@/services/client/vacancy.service"
import { useInfiniteQuery } from "@tanstack/react-query"

type useGetVacancyApplicationsParams = {
    vacancyPublicId: Vacancy['publicId']
    searchTerm: string
    status?: ApplicationStatus
}

export const useGetVacancyApplications = ({ vacancyPublicId, searchTerm, status }: useGetVacancyApplicationsParams) => {
    const query = useInfiniteQuery({
        queryKey: ['vacancyApplications', vacancyPublicId, searchTerm, status],
        initialPageParam: null as number | null,
        queryFn: async ({ pageParam }) => {
            const data = await getVacancyApplicationsService(vacancyPublicId, pageParam, searchTerm, status)

            return data
        },
        getNextPageParam: (lastPage) => lastPage.hasMore ? lastPage.nextCursor : undefined,
        staleTime: 2.5 * 60 * 1000,
        gcTime: 5 * 60 * 1000
    })


    const applications: VacancyApplication[] = query.data?.pages.flatMap(page => page.applications) || []

    return {
        ...query,
        applications
    }
}