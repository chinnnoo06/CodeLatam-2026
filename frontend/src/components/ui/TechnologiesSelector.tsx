"use client"

import { CheckCircleIcon, CheckIcon, ChevronDownIcon, ChevronUpIcon, MagnifyingGlassIcon, XMarkIcon } from "@heroicons/react/24/outline"
import { useState } from "react"
import { inputSearchBar } from "@/utils/styles/form"
import { Technology } from "@/schemas/catalog/catalog.schema"

type TechnologiesSelectorProps = {
    technologies: Technology[]
    selectedIds: number[]
    onToggle: (tech: Technology) => void
    onSelectAll: (category: string) => void
    onRemove: (techId: number) => void
    expandedCategories: Set<string>
    setExpandedCategories: (value: Set<string>) => void
}

export const TechnologiesSelector = ({
    technologies,
    selectedIds,
    onToggle,
    onSelectAll,
    onRemove,
    expandedCategories,
    setExpandedCategories,
}: TechnologiesSelectorProps) => {
    const [searchTerm, setSearchTerm] = useState("")

    const categories = Array.from(
        new Set(technologies.map(tech => tech.category))
    )

    const toggleCategory = (category: string) => {
        const newExpanded = new Set(expandedCategories)

        if (newExpanded.has(category)) newExpanded.delete(category)
        else newExpanded.add(category)

        setExpandedCategories(newExpanded)
    }

    const trimmedSearch = searchTerm.trim()

    const filteredTechnologies = trimmedSearch
        ? technologies.filter(tech =>
            tech.name.toLowerCase().includes(trimmedSearch.toLowerCase()) ||
            tech.category.toLowerCase().includes(trimmedSearch.toLowerCase())
        )
        : []

    const noResults = trimmedSearch.length > 0 && filteredTechnologies.length === 0

    return (
        <>
            <div className="relative">
                <input
                    type="text"
                    placeholder="Buscar tecnologías..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className={inputSearchBar}
                />

                <MagnifyingGlassIcon className="absolute left-3 top-3 w-4 h-4 lg:w-4.5 lg:h-4.5 text-[#262626]/75 stroke-2" />

                {searchTerm && (
                    <button
                        type="button"
                        onClick={() => setSearchTerm("")}
                        className="absolute right-3 top-3 text-[#262626]/75 hover:text-[#262626]"
                    >
                         <XMarkIcon className="w-4 h-4 lg:w-4.5 lg:h-4.5 stroke-2" />
                    </button>
                )}
            </div>

            {selectedIds.length > 0 && (
                <div className="bg-[#F2A922]/10 p-5 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-sm lg:text-base font-medium">
                            Tecnologías seleccionadas:
                        </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {technologies
                            .filter(t => selectedIds.includes(t.id))
                            .map(tech => (
                                <div
                                    key={tech.id}
                                    className="bg-white px-3 py-1.5 rounded-full border border-[#262626]/30 flex items-center gap-2 shadow-sm group cursor-pointer"
                                >
                                    <span className="text-xs lg:text-sm group-hover:text-[#F2A922]">
                                        {tech.name}
                                    </span>

                                    <button
                                        type="button"
                                        onClick={() => onRemove(tech.id)}
                                        className="group-hover:text-[#F2A922]"
                                    >
                                        <XMarkIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4 stroke-2" />
                                    </button>
                                </div>
                            ))}
                    </div>
                </div>
            )}

            {!trimmedSearch && (
                <div className="text-center py-10 border-2 border-dashed border-[#262626]/20">
                    <p className="text-sm lg:text-base text-[#262626]/75">
                        Ingresa un término para buscar tecnologías.
                    </p>
                </div>
            )}

            {noResults && (
                <p className="text-sm lg:text-base text-center text-[#F2A922] mt-2">
                    No existe ninguna tecnología con ese nombre.
                </p>
            )}

            {trimmedSearch && (
                <div className="space-y-5">
                    {categories.map(category => {
                        const categoryTechs = filteredTechnologies.filter(
                            tech => tech.category === category
                        )

                        if (categoryTechs.length === 0) return null

                        const selectedInCategory = categoryTechs.filter(tech =>
                            selectedIds.includes(tech.id)
                        )

                        const isExpanded = expandedCategories.has(category)

                        const allSelected = categoryTechs.every(tech =>
                            selectedIds.includes(tech.id)
                        )

                        return (
                            <div
                                key={category}
                                className="border border-[#262626]/10 hover:border-[#262626]/20 transition-all rounded-lg overflow-hidden"
                            >
                                {/* HEADER */}
                                <div
                                    onClick={() => toggleCategory(category)}
                                    className="w-full px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 sm:gap-0"
                                >
                                    <div className="flex items-center justify-between gap-3">
                                        <h3 className="font-medium text-sm lg:text-base">
                                            {category}
                                        </h3>

                                        <span className="text-xs lg:text-sm text-[#262626]/75">
                                            ({selectedInCategory.length}/{categoryTechs.length})
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-5">
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                onSelectAll(category)
                                            }}
                                            className="text-xs lg:text-sm hover:text-[#F2A922] font-medium flex items-center gap-1 cursor-pointer"
                                        >
                                            {allSelected ? (
                                                <>
                                                    <CheckCircleIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4 stroke-2" />
                                                    <span>Deseleccionar todas</span>
                                                </>
                                            ) : (
                                                <>
                                                    <CheckIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4 stroke-2" />
                                                    <span>Seleccionar todas</span>
                                                </>
                                            )}
                                        </button>

                                        {isExpanded ? (
                                            <ChevronUpIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4 hover:text-[#F2A922] cursor-pointer stroke-2" />
                                        ) : (
                                            <ChevronDownIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4 hover:text-[#F2A922] cursor-pointer stroke-2" />
                                        )}
                                    </div>
                                </div>

                                {/* GRID */}
                                {isExpanded && (
                                    <div className="p-6 bg-white">
                                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                                            {categoryTechs.map(tech => {
                                                const selected =
                                                    selectedIds.includes(tech.id)

                                                return (
                                                    <button
                                                        type="button"
                                                        key={tech.id}
                                                        onClick={() => onToggle(tech)}
                                                        className={`
                                                            relative group px-3 py-2 rounded-lg border-2 transition-all text-left flex items-center justify-between cursor-pointer
                                                            ${selected
                                                                ? 'border-[#F2A922] bg-[#F2A922]/10 hover:bg-[#F2A922]/20'
                                                                : 'border-[#262626]/30 hover:border-[#262626]/50 bg-white hover:shadow-md'
                                                            }
                                                        `}
                                                    >
                                                        <span className="font-medium text-xs lg:text-sm flex-1 truncate">
                                                            {tech.name}
                                                        </span>

                                                        {selected && (
                                                            <CheckIcon className="w-4 h-4 lg:w-5 lg:h-5 text-[#F2A922] ml-2 stroke-2" />
                                                        )}
                                                    </button>
                                                )
                                            })}
                                        </div>
                                    </div>
                                )}
                            </div>
                        )
                    })}
                </div>
            )}
        </>
    )
}