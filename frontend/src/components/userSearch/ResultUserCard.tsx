import Image from "next/image"
import { getProfilePhotoUrl } from "@/utils/media"
import { ArrowRightIcon, CheckBadgeIcon, XMarkIcon } from "@heroicons/react/24/outline"
import { ResultUser, SearchHistoryItem } from "@/schemas/social/userSearch/userSearch.schema"
import { useRouter } from '@/lib/I18n/navigation'
import { generateProfileSlug } from "@/utils/format"
import { useSearchHistory } from "@/hooks/social/userSearch/useSearchHistory"
import { useEffect } from "react"
import { toast } from "react-toastify"

type ResultUserCardProps = {
  resultUser: ResultUser
  searchHistoryItemId?: SearchHistoryItem['id']
  onClose: () => void
}

export const ResultUserCard = ({ resultUser, searchHistoryItemId, onClose }: ResultUserCardProps) => {
  const router = useRouter()
  const { addToSearchHistory, removeFromSearchHistory } = useSearchHistory()

  const { isFollowing, isFollowedBy } = resultUser.followStatus

  const followLabel = isFollowing ? "Siguiendo" : isFollowedBy ? "Te sigue" : null

  const mutualLabel = resultUser.mutualFollows > 0
    ? `${resultUser.mutualFollows} ${resultUser.mutualFollows === 1 ? "seguido" : "seguidos"} en común`
    : null

  const handleGoProfile = async () => {
    const url = `/profile/${generateProfileSlug(resultUser.userName, resultUser.publicId)}`
    await addToSearchHistory.handleAddToSearchHistory(resultUser.publicId)
    router.push(url)
    onClose()
  }

  useEffect(() => {
    if (addToSearchHistory.error) toast.error(addToSearchHistory.error)
    if (removeFromSearchHistory.error) toast.error(removeFromSearchHistory.error)
  }, [addToSearchHistory.error, removeFromSearchHistory.error])

  return (
    <div role="button" tabIndex={0} onClick={handleGoProfile} onKeyDown={(e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault()
        handleGoProfile()
      }
    }}
      className="group flex justify-between items-center gap-5 p-2 rounded-lg hover:bg-white/5 transition-colors duration-200 cursor-pointer"
    >
      <div className="flex items-center gap-2 min-w-0 cursor-pointer text-start">
        <Image
          width={100}
          height={100}
          src={getProfilePhotoUrl(resultUser.profilePhoto, resultUser.role)}
          alt='Foto de Perfil'
          className="shrink-0 w-9 h-9 lg:w-10 lg:h-10 rounded-full object-cover "
          priority
        />

        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-1 min-w-0">
            <p title={resultUser.userName} className="truncate text-xs lg:text-sm font-medium leading-tight text-white/75">
              {resultUser.userName}
            </p>

            {resultUser.role === "company" && (
              <CheckBadgeIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-[#F2A922] shrink-0 " />
            )}
          </div>

          <p className="text-xs lg:text-sm truncate mt-0.5 text-white/75">
            {resultUser.name}
          </p>

          {(followLabel || mutualLabel) && (
            <p className="truncate text-[10px] lg:text-xs mt-0.5 text-white/50">
              {followLabel && <span>{followLabel}</span>}
              {followLabel && mutualLabel && <span> · </span>}
              {mutualLabel && <span>{mutualLabel}</span>}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-end">
        {searchHistoryItemId ? (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              removeFromSearchHistory.handleRemoveFromSearchHistory(searchHistoryItemId)
            }}
            aria-label="Eliminar del historial"
            className="flex items-center justify-center w-8 h-8 lg:w-9 lg:h-9 rounded-lg text-white/75 hover:text-white hover:bg-white/5 duration-300 cursor-pointer"
          >
            <XMarkIcon className="w-5 h-5 lg:w-6 lg:h-6 stroke-2" />
          </button>
        ) : (
          <ArrowRightIcon className="w-5 h-5 lg:w-6 lg:h-6 stroke-2 text-white/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        )}
      </div>
    </div>
  )
}