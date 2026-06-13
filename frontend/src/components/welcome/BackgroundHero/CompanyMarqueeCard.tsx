import { cn } from "@/utils/cn"

type CompayMarqueeCardProps = {
    name: string
    color: string
    logo: React.ElementType
    description: string
}

export const CompanyMarqueeCard = ({ name, color, logo: Logo, description }: CompayMarqueeCardProps) => {

    return (
        <figure
            className={cn(
                "relative w-fit min-w-60 overflow-hidden rounded-lg border px-5 py-4",
                "border-white/10 bg-white/5 backdrop-blur-xl",
                "hover:bg-white/10 transition-all duration-300",
                "hover:border-white/20 cursor-pointer"
            )}
        >
            <div className="flex items-center gap-4">

                <div className="
                            flex items-center justify-center
                            w-11 h-11 rounded-lg
                            bg-white/5
                            border border-white/10
                            text-lg shrink-0
                        ">
                    <Logo className="w-4.5 h-4.5 lg:w-5 lg:h-5 transition-transform duration-300 group-hover:scale-110"
                        style={{
                            color
                        }}
                    />
                </div>

                <div className="flex flex-col justify-center items-start">
                    <figcaption className="text-sm lg:text-base font-semibold text-white">
                        {name}
                    </figcaption>

                    <p className="text-xs lg:text-sm text-white/70 leading-relaxed max-w-50">
                        {description}
                    </p>
                </div>

            </div>
        </figure>
    )
}
