"use client"

import { updateTechnologiesSkills } from "@/actions/candidate/update-technologies-skills.action"
import { useFormStatus } from "@/hooks/form/useFormStatus"
import { primaryButton, secondaryButton } from "@/utils/styles/button"
import { ArrowLeftCircleIcon } from "@heroicons/react/24/outline"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { toast } from "react-toastify"
import { TechnologiesSelector } from "../../../ui/TechnologiesSelector"
import { useGetTechnologies } from "@/hooks/common/useGetTechnologies"
import { Technology } from "@/schemas/catalog/catalog.schema"

type UpdateTechnologiesSkillsProps = {
  onClose: () => void,
  technologiesSkills: Technology[]
}

export const UpdateTechnologiesSkills = ({ onClose, technologiesSkills }: UpdateTechnologiesSkillsProps) => {
  const router = useRouter()
  const { data: technologies = [] } = useGetTechnologies()
  const [selectedTechnologies, setSelectedTechnologies] = useState<Technology[]>(technologiesSkills)

  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set())

  const { loading, startLoading, stopLoading } = useFormStatus()

  useEffect(() => {
    if (technologies.length) {
      setExpandedCategories(new Set(technologies.map(t => t.category)))
    }
  }, [technologies])

  // TOGGLE TECHNOLOGY
  const handleToggleTechnology = (tech: Technology) => {
    const exists = selectedTechnologies.some(
      ts => ts.id === tech.id
    )

    if (exists) {
      setSelectedTechnologies(prev =>
        prev.filter(ts => ts.id !== tech.id)
      )
    } else {
      setSelectedTechnologies(prev => [
        ...prev,
        tech
      ])
    }
  }

  // SELECT ALL POR CATEGORÍA
  const handleSelectAll = (category: string) => {
    const categoryTechs = technologies.filter(t => t.category === category)

    const allSelected = categoryTechs.every(tech =>
      selectedTechnologies.some(ts => ts.id === tech.id)
    )

    if (allSelected) {
      // quitar todos
      setSelectedTechnologies(prev =>
        prev.filter(ts =>
          !categoryTechs.some(ct => ct.id === ts.id)
        )
      )
    } else {
      // agregar faltantes
      const newOnes = categoryTechs.filter(
        tech =>
          !selectedTechnologies.some(ts => ts.id === tech.id)
      )

      setSelectedTechnologies(prev => [
        ...prev,
        ...newOnes
      ])
    }
  }

  // REMOVE
  const removeTechnology = (techId: number) => {
    setSelectedTechnologies(prev =>
      prev.filter(ts => ts.id !== techId)
    )
  }

  const onSubmit = async () => {
    startLoading()
    const idsToSend = selectedTechnologies.map(ts => ts.id)

    const res = await updateTechnologiesSkills(idsToSend)
    stopLoading()

    if (res.error) toast.error(res.error)

    if (res.success) {
      toast.success(res.success, { className: "toast-success" })
      router.refresh()
      onClose()
    }
  }

  return (
    <div className="p-4 rounded-lg border border-[#262626]/10 hover:border-[#262626]/20 transition-all space-y-5">

      <div className="flex flex-col sm:flex-row justify-between gap-2">
        <p className="text-sm lg:text-base text-[#262626]/75">
          Selecciona las tecnologías en las que tienes experiencia
        </p>

        <button
          onClick={onClose}
          className="cursor-pointer flex items-center gap-2 hover:text-[#F2A922] font-medium text-sm lg:text-base transition-colors">
          <ArrowLeftCircleIcon className="w-4 h-4 lg:w-5 lg:h-5" />
          Regresar
        </button>
      </div>

      <TechnologiesSelector
        technologies={technologies}
        selectedIds={selectedTechnologies.map(ts => ts.id)}
        onToggle={handleToggleTechnology}
        onSelectAll={handleSelectAll}
        onRemove={removeTechnology}
        expandedCategories={expandedCategories}
        setExpandedCategories={setExpandedCategories}
      />

      <div className="flex flex-col smallMedium:flex-row gap-2 justify-center smallMedium:max-w-lg smallMedium:mx-auto">
        <button className={`${secondaryButton} justify-center smallMedium:w-1/2`} type="button" disabled={loading} onClick={onClose}>
          Cancelar
        </button>
        <button className={`${primaryButton} justify-center smallMedium:w-1/2`} type="button" disabled={loading} onClick={onSubmit}>
          {loading ? 'Cargando...' : 'Actualizar Habilidades'}
        </button>
      </div>
    </div>
  )
}