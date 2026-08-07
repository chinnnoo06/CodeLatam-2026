import { cn } from "@/utils/cn"

type CompanyMarqueeCardProps = {
    name: string
    color: string
    logo: React.ElementType
    description: string
}

export const CompanyMarqueeCard = ({ name, color, logo: Logo, description }: CompanyMarqueeCardProps) => {

    return (
        <figure className="group relative w-72 shrink-0 overflow-hidden rounded-lg border p-5 border-white/25 backdrop-blur-xl hover:bg-white/5 transition-all duration-300 cursor-pointer">
            <div className="flex h-full items-center justify-center gap-5">

                <div className="
                            flex items-center justify-center
                            w-9 h-9 lg:w-10 lg:h-10 rounded-lg
                            bg-white/5
                            border border-white/10
                            shrink-0
                        ">
                    <Logo className="w-4.5 h-4.5 lg:w-5 lg:h-5 transition-transform duration-300 group-hover:scale-110"
                        style={{
                            color
                        }}
                    />
                </div>

                <div className="flex flex-col justify-center min-w-0">
                    <figcaption className="text-xs lg:text-sm font-semibold text-white">
                        {name}
                    </figcaption>

                    <p className="text-[10px] lg:text-xs text-white/75 leading-relaxed line-clamp-2">
                        {description}
                    </p>
                </div>

            </div>
        </figure>
    )
}