import { TechnologiesSelector } from '@/components/ui/TechnologiesSelector'
import { useGetTechnologies } from '@/hooks/common/useGetTechnologies'
import { useAddVacancyFormStore } from '@/stores/addVacancyFormStore'
import { useEffect, useState } from 'react'

export const StepTwoForm = () => {
  const { data: technologies = [] } = useGetTechnologies()
  const draftVacancy = useAddVacancyFormStore(store => store.draftVacancy)
  const setFieldVacancy = useAddVacancyFormStore(store => store.setFieldVacancy)
  const errorsVacancy = useAddVacancyFormStore(store => store.errorsVacancy)

  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    new Set(technologies.map(tech => tech.category))
  )

  useEffect(() => {
    if (technologies.length) {
      setExpandedCategories(new Set(technologies.map(t => t.category)))
    }
  }, [technologies])

  const handleToggleTechnology = (tech: { id: number }) => {
    const current = draftVacancy.technologiesRequired ?? []

    if (current.includes(tech.id)) {
      setFieldVacancy(
        "technologiesRequired",
        current.filter(id => id !== tech.id)
      )
    } else {
      setFieldVacancy(
        "technologiesRequired",
        [...current, tech.id]
      )
    }
  }

  const handleSelectAll = (category: string) => {
    const categoryTechs = technologies.filter(tech => tech.category === category).map(tech => tech.id)
    const currentTechs = draftVacancy.technologiesRequired ?? []
    const allSelected = categoryTechs.every(id => currentTechs.includes(id))
    if (allSelected) setFieldVacancy("technologiesRequired", currentTechs.filter(id => !categoryTechs.includes(id)))
    else setFieldVacancy("technologiesRequired", [...new Set([...currentTechs, ...categoryTechs])])
  }

  const removeTechnology = (techId: number) => {
    setFieldVacancy("technologiesRequired", (draftVacancy.technologiesRequired ?? []).filter(id => id !== techId))
  }

  return (
    <div className="form-group space-y-5">
      <div className="space-y-0">
        <h2 className="text-xl lg:text-2xl font-semibold text-[#262626]">
          Tecnologías Requeridas
        </h2>

        <p className="text-sm lg:text-base text-[#262626]/75">
          Selecciona las tecnologías en las que tienes experiencia
        </p>
      </div>

      <TechnologiesSelector
        technologies={technologies}
        selectedIds={draftVacancy.technologiesRequired ?? []}
        onToggle={handleToggleTechnology}
        onSelectAll={handleSelectAll}
        onRemove={removeTechnology}
        expandedCategories={expandedCategories}
        setExpandedCategories={setExpandedCategories}
      />

      {errorsVacancy.technologiesRequired && <p className="text-red-500 text-xs lg:text-sm mt-1">{errorsVacancy.technologiesRequired}</p>}
    </div>
  )
}
