import { Spinner } from '@/components/ui/Spinner'
import { VacanciesList } from '@/components/vacancy/VacanciesList'
import { useGetCompanyVacancies } from '@/hooks/vacancy/useGetCompanyVacancies'

export const CompanyProfileVacancies = ({ publicId }: { publicId: string, }) => {
  const { vacancies, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useGetCompanyVacancies({publicId})

  return (
    <div className='w-full h-full'>
      {isLoading ? (
        <div className='flex flex-col justify-center w-full h-full min-h-[30vh]'>
          <Spinner />
        </div>
      ) : (
        <>
          {vacancies && (
            <VacanciesList
              vacancies={vacancies}
              fetchNextPage={fetchNextPage}
              hasNextPage={hasNextPage ?? false}
              isFetchingNextPage={isFetchingNextPage}
            />
          )}
        </>
      )}
    </div>
  )
}
