"use client"

import { surface } from "@/utils/styles/surface"
import { ChevronLeftIcon, ChevronRightIcon, SparklesIcon } from "@heroicons/react/24/outline"
import { useEffect, useRef, useState } from "react"

type SuggestionCarouselProps = {
    title: string
    children: React.ReactNode
}

export const SuggestionCarousel = ({ title, children }: SuggestionCarouselProps) => {
    const scrollRef = useRef<HTMLDivElement>(null)
    const [canLeft, setCanLeft] = useState(false)
    const [canRight, setCanRight] = useState(false)

    const updateArrows = () => {
        const el = scrollRef.current
        if (!el) return
        setCanLeft(el.scrollLeft > 0)
        setCanRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1)
    }

    useEffect(() => {
        updateArrows()
        const el = scrollRef.current
        if (!el) return
        el.addEventListener("scroll", updateArrows)
        window.addEventListener("resize", updateArrows)
        return () => {
            el.removeEventListener("scroll", updateArrows)
            window.removeEventListener("resize", updateArrows)
        }
    }, [children])

    const scroll = (dir: "left" | "right") => {
        const el = scrollRef.current
        if (!el) return
        const amount = el.clientWidth * 0.8
        el.scrollBy({ left: dir === "left" ? -amount : amount, behavior: "smooth" })
    }

    return (
        <div className={`${surface} flex flex-col overflow-hidden`}>
            <p className="p-5 border-b border-[#262626]/25 text-[#262626] text-sm lg:text-base font-medium leading-tight">
                {title}
            </p>

            <div className="relative">
                {canLeft && (
                    <button
                        onClick={() => scroll("left")}
                        aria-label="Anterior"
                        className="absolute left-2 top-1/2 -translate-y-1/2 z-10 hidden lg:flex items-center justify-center w-9 h-9 rounded-full bg-white shadow-md ring-1 ring-[#262626]/10 text-[#262626] hover:bg-[#F2A922] hover:text-white transition-colors cursor-pointer"
                    >
                        <ChevronLeftIcon className="w-5 h-5 stroke-2" />
                    </button>
                )}

                <div ref={scrollRef} className="flex gap-5 overflow-x-auto p-5 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"  >
                    {children}
                </div>

                {canRight && (
                    <button
                        onClick={() => scroll("right")}
                        aria-label="Siguiente"
                        className="absolute right-2 top-1/2 -translate-y-1/2 z-10 hidden lg:flex items-center justify-center w-9 h-9 rounded-full bg-white shadow-md ring-1 ring-[#262626]/10 text-[#262626] hover:bg-[#F2A922] hover:text-white transition-colors cursor-pointer"
                    >
                        <ChevronRightIcon className="w-5 h-5 stroke-2" />
                    </button>
                )}
            </div>
        </div>
    )
}