"use client"

import { useEffect, useState } from "react"
import { TechnologiesSelector } from "@/components/ui/TechnologiesSelector"
import { useGetTechnologies } from "@/hooks/common/useGetTechnologies"
import { useRegisterCandidateFormStore } from "@/stores/registerCandidateFormStore"

export const StepThreeForm = () => {
  const { data: technologies = [] } = useGetTechnologies()
  const draftCandidate = useRegisterCandidateFormStore(store => store.draftCandidate)
  const setFieldCandidate = useRegisterCandidateFormStore(store => store.setFieldCandidate)
  const errorsCandidate = useRegisterCandidateFormStore(store => store.errorsCandidate)

  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    new Set(technologies.map(tech => tech.category))
  )

  useEffect(() => {
    if (technologies.length) {
      setExpandedCategories(new Set(technologies.map(t => t.category)))
    }
  }, [technologies])

  const handleToggleTechnology = (tech: { id: number }) => {
    const current = draftCandidate.technologiesSkills ?? []

    if (current.includes(tech.id)) {
      setFieldCandidate(
        "technologiesSkills",
        current.filter(id => id !== tech.id)
      )
    } else {
      setFieldCandidate(
        "technologiesSkills",
        [...current, tech.id]
      )
    }
  }

  const handleSelectAll = (category: string) => {
    const categoryTechs = technologies.filter(tech => tech.category === category).map(tech => tech.id)
    const currentTechs = draftCandidate.technologiesSkills ?? []
    const allSelected = categoryTechs.every(id => currentTechs.includes(id))
    if (allSelected) setFieldCandidate("technologiesSkills", currentTechs.filter(id => !categoryTechs.includes(id)))
    else setFieldCandidate("technologiesSkills", [...new Set([...currentTechs, ...categoryTechs])])
  }

  const removeTechnology = (techId: number) => {
    setFieldCandidate("technologiesSkills", (draftCandidate.technologiesSkills ?? []).filter(id => id !== techId))
  }

  return (
    <div className="form-group space-y-5">
      <div className="space-y-0">
        <h2 className="text-xl lg:text-2xl font-semibold text-[#262626]">
          Tecnologías Dominadas
        </h2>

        <p className="text-sm lg:text-base text-[#262626]/75">
          Selecciona las tecnologías en las que tienes experiencia
        </p>
      </div>

      <TechnologiesSelector
        technologies={technologies}
        selectedIds={draftCandidate.technologiesSkills ?? []}
        onToggle={handleToggleTechnology}
        onSelectAll={handleSelectAll}
        onRemove={removeTechnology}
        expandedCategories={expandedCategories}
        setExpandedCategories={setExpandedCategories}
      />

      {errorsCandidate.technologiesSkills && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsCandidate.technologiesSkills}</p>}
    </div>
  )
}