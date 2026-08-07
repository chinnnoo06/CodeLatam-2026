"use client"

import { useGetCompaniesSuggestions } from "@/hooks/social/suggestions/useGetCompaniesSuggestions"
import { ChevronDownIcon } from "@heroicons/react/24/outline"
import { SuggestionsUserCard } from "./SuggestionsUserCard"
import { ModalTrigger } from "@/components/ui/ModalTrigger"
import { AllCompaniesSuggestions } from "./AllCompaniesSuggestions"
import { ResponsiveModal } from "@/components/ui/ResponsiveModal"
import { Spinner } from "@/components/ui/Spinner"
import { surface } from "@/utils/styles/surface"

export const CompaniesSuggestions = () => {
    const { firstPageSuggestions, isLoading } = useGetCompaniesSuggestions()

    return (
        <div className={`flex flex-col overflow-hidden ${surface}`}>
            <div className='flex flex-col sm:flex-row gap-5 sm:items-center justify-between p-5 border-b border-[#262626]/25'>
                <p className="text-[#262626] text-sm lg:text-base font-medium leading-tight">
                    Sugerencias de empreas más activas
                </p>

                <ModalTrigger
                    renderTrigger={(onOpen) => (
                        <button type="button" onClick={onOpen} className="text-xs lg:text-sm text-[#262626]/75 hover:text-[#262626] font-medium cursor-pointer flex items-center gap-2">
                            Mostrar Todo
                            <ChevronDownIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4 stroke-2" />
                        </button>
                    )}
                >
                    {(onClose, isOpen) => (
                        <ResponsiveModal title="Sugerencias de empreas más activas" isOpen={isOpen} onClose={onClose}>
                            <AllCompaniesSuggestions />
                        </ResponsiveModal>

                    )}
                </ModalTrigger>
            </div>

            {isLoading ? (
                <div className='flex items-center justify-center min-h-[30vh]'>
                    <Spinner />
                </div>
            ) : (
                <>
                    {firstPageSuggestions.length ? (
                        <>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5 p-5">
                                {firstPageSuggestions.map(suggestedUser => (
                                    <SuggestionsUserCard key={suggestedUser.id} suggestedUser={suggestedUser} fullWidth={true} />
                                ))}
                            </div>
                        </>

                    ) : (
                        <div className="min-h-[30vh] h-full flex justify-center items-center text-[#262626]/75 text-xs lg:text-sm py-5">
                            No hay sugerencias
                        </div>
                    )}
                </>
            )}
        </div>
    )
}
