import { useAnimatedAction } from '@/hooks/ui/useAnimatedAction'
import { useFavoriteVavancy } from '@/hooks/vacancy/useFavoriteVacancy'
import { BookmarkIcon } from '@heroicons/react/24/outline'
import { useEffect } from 'react'
import { toast } from 'react-toastify'

export const VacancyFavoriteButton = ({ publicId }: { publicId: string }) => {
    const { isFavorite, loading, handleClick, error } = useFavoriteVavancy({ publicId })
    const { animate: animateFavorite, handleAnimatedAction: handleAnimatedFavorite } = useAnimatedAction({ action: handleClick })

    useEffect(() => {
        if (error) toast.error(error)
    }, [error])

    return (
        <button className=" cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed" onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()

            handleAnimatedFavorite()
        }} disabled={loading}>
            <BookmarkIcon className={`w-5 h-5 lg:w-6 lg:h-6 transition-all duration-300
                    ${!loading ? "hover:scale-105" : ""}
                    ${isFavorite ? "fill-black" : ""}
                    ${animateFavorite ? "scale-125" : "scale-100"}`}
            />
        </button>
    )
}
