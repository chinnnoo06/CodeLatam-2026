import { useGetSearchHistory } from "@/hooks/social/userSearch/useGetSearchHistory"
import { Spinner } from "../ui/Spinner"
import { ResultUserCard } from "./ResultUserCard"

export const SearchHistoryList = ({ onClose }: { onClose: () => void }) => {
    const { searchHistory, isLoading } = useGetSearchHistory()

    return (
        <>
            <p className="text-sm lg:text-base text-white mb-5 px-2">
                Historial de búsqueda reciente
            </p>

            {isLoading ? (
                <div className='flex items-center justify-center min-h-[30vh]'>
                    <Spinner dark={true} />
                </div>
            ) : (
                <>
                    {searchHistory.length ? (
                        <div className="flex flex-col gap-2">
                            {searchHistory.map(item => (
                                <ResultUserCard key={item.id} resultUser={item.resultUser} searchHistoryItemId={item.id} onClose={onClose} />
                            ))}
                        </div>
                    ) : (
                        <div className="h-full flex justify-center items-center text-white/75 text-xs lg:text-sm">
                            No hay historial busqueda
                        </div>
                    )}
                </>
            )}
        </>
    )
}