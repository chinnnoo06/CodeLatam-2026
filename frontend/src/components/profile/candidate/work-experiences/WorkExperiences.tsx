"use client"

import { useState } from "react"
import { PlusIcon, ChevronDownIcon } from '@heroicons/react/24/outline'
import { WorkExperienceCard } from "./WorkExperienceCard"
import { AddWorkExperience } from "./AddWorkExperience"
import { UpdateWorkExperience } from "./UpdateWorkExperience"
import { WorkExperience } from "@/schemas/user/candidate/workExperience/workExperience.schema"
import { surface } from "@/utils/styles/surface"

type WorkExperiencesProps = {
  isOwner?: boolean
  workExperiences: WorkExperience[]
}

export const WorkExperiences = ({ isOwner = false, workExperiences }: WorkExperiencesProps) => {
  const [visibleExperiences, setVisibleExperiences] = useState(2)
  const [addExperience, setAddExperience] = useState(false)
  const [editExperience, setEditExperience] = useState<WorkExperience | null>(null)

  const showMoreExperiences = () => {
    setVisibleExperiences(prev => prev + 2)
  }

  const visibleExperiencesList = workExperiences?.slice(0, visibleExperiences) || []
  const hasMoreExperiences = workExperiences?.length > visibleExperiences

  return (
    <div className={`flex flex-col h-full w-full p-5 ${surface}`}>

      <div className="flex items-center gap-2 mb-5 pb-2 border-b border-[#262626]/25">
        <div className="w-1 h-5 bg-[#262626]/75 rounded-full"></div>
        <h3 className="text-[#262626] font-semibold text-base lg:text-lg uppercase tracking-wider">
          Experiencia Laboral
        </h3>
      </div>

      {!addExperience && !editExperience ? (
        <div className="flex flex-col gap-5">
          {workExperiences && workExperiences.length > 0 ? (
            <>
              {visibleExperiencesList.map((workExperience) => (
                <div key={workExperience.id} className="group relative">
                  <WorkExperienceCard
                    isOwner={isOwner}
                    workExperience={workExperience}
                    onEdit={() => setEditExperience(workExperience)}
                  />
                </div>
              ))}

              {hasMoreExperiences && (
                <button
                  onClick={showMoreExperiences}
                  className="flex items-center gap-1 text-[#262626]/75 hover:text-[#262626] transition-colors text-xs lg:text-sm cursor-pointer"
                >
                  <ChevronDownIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                  <span>Ver más experiencias</span>
                </button>
              )}
            </>
          ) : (
            <div className="text-center py-20 text-[#262626]/75 text-sm lg:text-base">
              Sin experiencias laborales registradas
            </div>
          )}

          {/* Botón agregar */}
          {isOwner && (
            <div className="pt-5 border-t border-[#262626]/25">
              <button
                onClick={() => setAddExperience(true)}
                className="flex items-center gap-2 py-1.5 px-5 text-xs lg:text-sm font-medium rounded-lg border border-dashed border-[#262626]/50 hover:border-[#262626]/75 hover:bg-[#262626]/5 transition-all mx-auto cursor-pointer"
              >
                <PlusIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                <span className="uppercase tracking-wider">
                  Agregar experiencia laboral
                </span>
              </button>
            </div>
          )}

        </div>

      ) : addExperience ? (

        <AddWorkExperience onClose={() => setAddExperience(false)} />

      ) : (

        <UpdateWorkExperience
          onClose={() => setEditExperience(null)}
          workExperience={editExperience!}
        />

      )}

    </div>
  )
}