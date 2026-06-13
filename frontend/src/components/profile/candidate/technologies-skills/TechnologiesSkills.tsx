"use client"

import { PlusIcon } from '@heroicons/react/24/outline'
import { useState } from 'react'
import { Technology } from '@/schemas/catalog/catalog.schema'
import { UpdateTechnologiesSkills } from './UpdateTechnologiesSkills'

type TechonologiesSkillsProps = {
  isOwner?: boolean
  technologiesSkills: Technology[]
}

export const TechnologiesSkills = ({ isOwner, technologiesSkills }: TechonologiesSkillsProps) => {
  const [updateTechnologies, setUpdateTechnologies] = useState(false)

  return (
    <div className='flex flex-col h-full w-full'>
      <div className="flex items-center gap-2 mb-6 pb-2 border-b border-[#262626]/25">
        <div className="w-1 h-5 bg-[#262626]/75 rounded-full"></div>
        <h3 className="text-[#262626] font-semibold text-base lg:text-lg uppercase tracking-wider">
          Tecnologías Dominadas
        </h3>
      </div>

      {!updateTechnologies ? (
        <div className='space-y-5'>
          {technologiesSkills.length > 0 ? (
            <div className="flex gap-6 gap-y-5 rounded-lg p-4 border border-[#262626]/25 hover:border-[#262626]/30">
              <div className="flex flex-wrap gap-2">
                {technologiesSkills.map(tech => (
                  <div key={tech.id} className="px-3 py-1.5 rounded-lg border transition-all text-left border-[#F2A922] bg-[#F2A922]/10 hover:bg-[#F2A922]/20 cursor-pointer">
                    <span className="text-xs lg:text-sm">{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-20 text-[#262626]/75 text-sm lg:text-base">
              Sin tecnologías dominadas
            </div>
          )}

          {isOwner && (
            <div className="pt-5 border-t border-[#262626]/25">
              <button
                onClick={() => setUpdateTechnologies(true)}
                className="flex items-center gap-2 py-1.5 px-5 text-xs lg:text-sm font-medium rounded-lg border border-dashed border-[#262626]/50 hover:border-[#262626]/75 hover:bg-[#262626]/5 transition-all mx-auto cursor-pointer"
              >
                <PlusIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                <span className="uppercase tracking-wider">
                  Actualizar Habilidades
                </span>
              </button>
            </div>
          )}
        </div>
      ) : <UpdateTechnologiesSkills onClose={() => setUpdateTechnologies(false)} technologiesSkills={technologiesSkills} />}


    </div>
  )
}
