import { inputSearchBar } from '@/utils/styles/form'
import { MagnifyingGlassIcon, XMarkIcon } from '@heroicons/react/24/outline'
import React from 'react'

type SearchUsersBarProps = {
    searchTerm: string
    setSearchTerm: React.Dispatch<React.SetStateAction<string>>
}

export const SearchUsersBar = ({ searchTerm, setSearchTerm }: SearchUsersBarProps) => {
    return (
        <div className="relative">
            <input
                type="text"
                placeholder="Buscar Usuarios..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={inputSearchBar}
            />
            <MagnifyingGlassIcon className="absolute left-3 top-3 w-4 h-4 lg:w-4.5 lg:h-4.5 stroke-2 text-[#262626]/75" />
            {searchTerm && (
                <button
                    onClick={() => setSearchTerm("")}
                    className="absolute right-3 top-3 text-[#262626]/75 hover:text-[#262626] transition-colors duration-300 cursor-pointer"
                >
                    <XMarkIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5 stroke-2" />
                </button>
            )}
        </div>
    )
}