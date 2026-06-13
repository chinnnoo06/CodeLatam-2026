import { Vacancy } from "@/schemas/vacancy/vacancy.schema"

type VacancySecondaryInfoProps = {
    vacancy: {
        technologiesRequired: Vacancy['technologiesRequired'],
        description: Vacancy['description'],
        address: Vacancy['address']
    },
}

export const VacancySecondaryInfo = ({ vacancy }: VacancySecondaryInfoProps) => {
    return (
        <div className='px-4 flex flex-col gap-4 flex-1 min-h-0 overflow-y-auto pt-4 border-t border-[#262626]/25'>
            <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                    <p className="text-[#262626] text-sm lg:text-base font-medium leading-tight">
                        Tecnologías Requeridas
                    </p>
                    <span className="text-[10px] lg:text-xs font-semibold text-[#F2A922] bg-[#F2A922]/10 px-2 py-0.5 rounded-full">
                        {vacancy.technologiesRequired.length}
                    </span>
                </div>

                {/* Group by category */}
                {Array.from(
                    vacancy.technologiesRequired.reduce((acc, tech) => {
                        if (!acc.has(tech.category)) acc.set(tech.category, [])
                        acc.get(tech.category)!.push(tech)
                        return acc
                    }, new Map<string, typeof vacancy.technologiesRequired>())
                ).map(([category, techs]) => (
                    <div key={category} className="flex flex-col gap-1.5">
                        <span className="text-[10px] lg:text-xs font-semibold uppercase tracking-widest text-[#262626]/75">
                            {category}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                            {techs.map((tech) => (
                                <span
                                    key={tech.id}
                                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-[#262626]/4 text-[#262626]/75 border border-[#262626]/[0.07] hover:border-[#F2A922]/40 hover:bg-[#F2A922]/5 transition-all duration-150"
                                >
                                    <span className="w-1 h-1 rounded-full bg-[#F2A922]/60 shrink-0" />
                                    {tech.name}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <div className='flex flex-col gap-2'>
                <p className="text-[#262626] text-sm lg:text-base font-medium leading-tight line-clamp-3 group-hover:text-[#F2A922] transition-colors">
                    Acerca del Empleo
                </p>

                <div className="text-[#262626]/75 text-xs lg:text-sm leading-relaxed">
                    {vacancy.description
                        .split("\n\n")
                        .map((paragraph, index) => (
                            <p key={index} className="mb-2">
                                {paragraph}
                            </p>
                        ))}

                    <p>
                        <span className="font-medium text-[#262626]">
                            Ubicación:
                        </span>{" "}
                        {vacancy.address}
                    </p>
                </div>
            </div>
        </div>
    )
}
