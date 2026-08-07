"use client"

import { primaryButton } from '@/utils/styles/button'
import { CatalogVacancyFormResponse } from '@/schemas/catalog/catalog.response.schema'
import { label, select } from '@/utils/styles/form'
import { surface } from '@/utils/styles/surface'
import { ChevronDownIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline'
import { useForm } from 'react-hook-form'
import { SearchVacanciesFiltersForm, SearchVacanciesFiltersFormSchema } from '@/schemas/vacancy/vacancy.form.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { TechnologiesSelector } from '@/components/ui/TechnologiesSelector'
import { useGetTechnologies } from '@/hooks/common/useGetTechnologies'
import { useEffect, useState } from 'react'
import { useRouter } from '@/lib/I18n/navigation'
import { useSearchParams } from 'next/navigation'

export const SearchVacanciesForm = ({ catalogForm }: { catalogForm: CatalogVacancyFormResponse }) => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { data: technologies = [] } = useGetTechnologies()

  const initialTechnologies = searchParams.get("technologiesRequired")?.split(",").map(Number).filter((id) => !Number.isNaN(id)) ?? []

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
    resolver: zodResolver(SearchVacanciesFiltersFormSchema),
    defaultValues: {
      workingMethodId: searchParams.get("workingMethodId") ? Number(searchParams.get("workingMethodId")) : undefined,
      workdayTypeId: searchParams.get("workdayTypeId") ? Number(searchParams.get("workdayTypeId")) : undefined,
      stateId: searchParams.get("stateId") ? Number(searchParams.get("stateId")) : undefined,
      technologiesRequired: initialTechnologies.length > 0 ? initialTechnologies : []
    }
  })

  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    new Set(technologies.map(tech => tech.category))
  )

  useEffect(() => {
    if (technologies.length) {
      setExpandedCategories(new Set(technologies.map(t => t.category)))
    }
  }, [technologies])

  const selectedTechnologies = watch("technologiesRequired") ?? []

  const handleToggleTechnology = (tech: { id: number }) => {
    const current = selectedTechnologies

    if (current.includes(tech.id)) {
      setValue(
        "technologiesRequired",
        current.filter(id => id !== tech.id),
        { shouldValidate: true }
      )
    } else {
      setValue(
        "technologiesRequired",
        [...current, tech.id],
        { shouldValidate: true }
      )
    }
  }

  const handleSelectAll = (category: string) => {
    const categoryTechs = technologies
      .filter(tech => tech.category === category)
      .map(tech => tech.id)
    const current = selectedTechnologies
    const allSelected = categoryTechs.every(id => current.includes(id))

    if (allSelected) {
      setValue(
        "technologiesRequired",
        current.filter(id => !categoryTechs.includes(id)),
        { shouldValidate: true }
      )
    } else {
      setValue(
        "technologiesRequired",
        [...new Set([...current, ...categoryTechs])],
        { shouldValidate: true }
      )
    }
  }

  const removeTechnology = (techId: number) => {
    setValue(
      "technologiesRequired",
      selectedTechnologies.filter(id => id !== techId),
      { shouldValidate: true }
    )
  }

  const onSearch = (data: SearchVacanciesFiltersForm) => {
    const params = new URLSearchParams()

    if (data.workingMethodId) params.set("workingMethodId", String(data.workingMethodId))
    if (data.workdayTypeId) params.set("workdayTypeId", String(data.workdayTypeId))
    if (data.stateId) params.set("stateId", String(data.stateId))
    if (data.technologiesRequired?.length) params.set("technologiesRequired", data.technologiesRequired.join(","))

    const queryString = params.toString()

    router.push(queryString ? `/jobs/search/results?${queryString}` : "/jobs/search/results")
  }

  return (
    <div className={`mx-auto flex flex-col w-full h-full p-5 ${surface}`}>

      <form className='flex flex-col h-full gap-5' onSubmit={handleSubmit(onSearch)}>

        <div className="flex flex-col pb-5 border-b border-[#262626]/25">
          <h3 className="text-[#262626] font-semibold text-base lg:text-lg">
            Filtros de búsqueda
          </h3>
          <p className="text-xs lg:text-sm text-[#262626]/75">
            Combina modalidad, jornada, estado y tecnologías para afinar tus resultados.
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 w-full'>
          <div className="form-group">
            <label htmlFor="workingMethodId" className={label}>Modalidad de trabajo</label>
            <div className="relative">

              <select id="workingMethodId" {...register("workingMethodId")} className={select}>
                <option value="">Seleccione</option>

                {catalogForm.workingMethods.map((workingMethod) => (
                  <option key={workingMethod.id} value={workingMethod.id}>
                    {workingMethod.name}
                  </option>
                ))}

              </select>

              <ChevronDownIcon
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 lg:w-5 lg:h-5 text-[#262626]"
              />
            </div>
            {errors.workingMethodId && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.workingMethodId.message}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="workdayTypeId" className={label}>Tipo de jornada</label>
            <div className="relative">

              <select id="workdayTypeId" {...register("workdayTypeId")} className={select}>
                <option value="">Seleccione</option>

                {catalogForm.workdayTypes.map((workdayType) => (
                  <option key={workdayType.id} value={workdayType.id}>
                    {workdayType.name}
                  </option>
                ))}

              </select>

              <ChevronDownIcon
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 lg:w-5 lg:h-5 text-[#262626]"
              />
            </div>
            {errors.workdayTypeId && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.workdayTypeId.message}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="stateId" className={label}>Estado</label>
            <div className="relative">

              <select id="stateId" {...register("stateId")} className={select}>
                <option value="">Seleccione</option>

                {catalogForm.states.map((state) => (
                  <option key={state.id} value={state.id}>
                    {state.name}
                  </option>
                ))}

              </select>

              <ChevronDownIcon
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 lg:w-5 lg:h-5 text-[#262626]"
              />
            </div>
            {errors.stateId && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.stateId.message}</p>}
          </div>
        </div>

        <div className="form-group space-y-5 pt-5 border-t border-[#262626]/25">

          <label className={label}>  Busca y selecciona las tecnologías que deseas encontrar en las vacantes. </label>

          <TechnologiesSelector
            technologies={technologies}
            selectedIds={selectedTechnologies}
            onToggle={handleToggleTechnology}
            onSelectAll={handleSelectAll}
            onRemove={removeTechnology}
            expandedCategories={expandedCategories}
            setExpandedCategories={setExpandedCategories}
          />

          {errors.technologiesRequired && <p className="text-red-500 text-xs lg:text-sm mt-1">{errors.technologiesRequired.message}</p>}
        </div>

        <div className="flex justify-end pt-5 border-t border-[#262626]/25">
          <button type="submit" className={primaryButton}>
            <MagnifyingGlassIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4 mr-2 stroke-2" />
            Buscar vacantes
          </button>
        </div>
      </form>
    </div>
  )
}