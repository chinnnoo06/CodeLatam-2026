import { useLockBodyScroll } from '@/hooks/ui/useLockBodyScroll'
import { useSearch } from '@/hooks/ui/useSearch.ts'
import { ArrowLeftIcon, MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { SearchHistoryList } from './SearchHistoryList'
import { UserSearchResultsList } from './UserSearchResultsList'

type UserSearchModalProps = {
  isVisible: boolean
  onClose: () => void
}

export const UserSearchModal = ({ isVisible, onClose }: UserSearchModalProps) => {
  useLockBodyScroll(isVisible)
  const { searchTerm, setSearchTerm, debouncedSearch } = useSearch()

  const showHistory = debouncedSearch.trim() === ""

  return (
    <div className={`fixed top-0 left-0 right-0 bottom-0 z-999 flex justify-center ${isVisible ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'} transition-opacity duration-300`}>
      <div className="absolute inset-0 bg-[#262626]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.04),transparent_55%)]" />

      <div className="absolute w-full max-w-3xl my-5 px-5">
        <div className='flex gap-5 items-center justify-center w-full px-2'>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar búsqueda"
            className="flex items-center justify-center w-8 h-8 lg:w-9 lg:h-9 rounded-lg text-white/75 hover:text-white hover:bg-white/5 duration-300 cursor-pointer"
          >
            <ArrowLeftIcon className="w-5 h-5 lg:w-6 lg:h-6 stroke-2" />
          </button>

          <div className="relative w-full">
            <input
              type="text"
              placeholder="Buscar Usuarios..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-10 py-2 rounded-lg bg-white border border-white text-[#262626]/75 placeholder-[#262626]/50 focus:outline-none focus:border-[#F2A922] transition-all duration-300 text-xs lg:text-sm hover:border-[#F2A922]/80"
            />
            <MagnifyingGlassIcon className="absolute left-3 top-3 w-4 h-4 lg:w-4.5 lg:h-4.5 text-[#262626]/75 stroke-2" />
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                aria-label="Limpiar búsqueda"
                className="absolute right-3 top-3 text-[#262626]/75 hover:text-[#262626] transition-colors duration-300 cursor-pointer"
              >
                <XMarkIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5" />
              </button>
            )}
          </div>
        </div>

        <div className="mt-5">
          {showHistory ? <SearchHistoryList onClose={onClose} /> : <UserSearchResultsList debouncedSearch={debouncedSearch} onClose={onClose} />}
        </div>
      </div>
    </div>
  )
}