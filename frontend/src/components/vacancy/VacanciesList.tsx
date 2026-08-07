
import { useWindowInfiniteScroll } from '@/hooks/ui/useWindowInfiniteScroll'
import { Spinner } from '../ui/Spinner'
import { VacancyCard } from './VacancyCard'
import { VacancyInList } from '@/schemas/vacancy/vacancy.schema'

type VacanciesGridProps = {
    vacancies: VacancyInList[]
    fetchNextPage: () => Promise<any>
    hasNextPage: boolean
    isFetchingNextPage: boolean
}

export const VacanciesList = ({ vacancies, fetchNextPage, hasNextPage, isFetchingNextPage }: VacanciesGridProps) => {
    useWindowInfiniteScroll({ fetchNextPage, hasNextPage, isFetchingNextPage, itemsLength: vacancies.length, })

    return (
        <div className={`flex flex-col min-h-[30vh] ${vacancies.length === 0 && 'justify-center'}`}>
            {vacancies.length === 0 ? (
                <div className="text-center py-20 text-[#262626]/75 text-sm lg:text-base">
                    No hay vacantes todavía
                </div>
            ) : (
                <>
                    <div className='flex flex-col gap-5 w-full min-h-[30vh]'>
                        {vacancies.map((vacancy) => (
                            <VacancyCard key={vacancy.id} vacancy={vacancy} />
                        ))
                        }
                    </div>

                    {isFetchingNextPage && (
                        <div className='flex items-center justify-center h-[10vh]'>
                            <Spinner dotSize="w-2 h-2 lg:w-2.5 lg:h-2.5" />
                        </div>
                    )}
                </>
            )}
        </div>
    )
}