"use client"

import SplitText from '@/components/ui/animations/SplitText'

export const HeroHeadline = () => {
    return (
        <h1 className="flex flex-col gap-1" aria-label="Todo lo necesario para tu vida profesional en un solo lugar.">
            <SplitText
                tag="span"
                text="Todo lo necesario para tu"
                className="block text-[3rem] lg:text-[4.5rem] hero:text-[6rem] font-bold text-white leading-none"
                delay={40}
                duration={0.8}
                ease="power4.out"
                splitType="chars"
                textAlign="center"
                from={{ opacity: 0, y: 50, filter: "blur(10px)" }}
                to={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            />

            <SplitText
                tag="span"
                text="vida profesional"
                className="block text-[3rem] lg:text-[4.5rem] hero:text-[6rem] font-bold text-[#F2A922] leading-none"
                delay={70}
                duration={1}
                ease="power4.out"
                splitType="chars"
                textAlign="center"
                from={{ opacity: 0, y: 80, filter: "blur(20px)" }}
                to={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            />

            <SplitText
                tag="span"
                text="en un solo lugar."
                className="block text-[3rem] lg:text-[4.5rem] hero:text-[6rem] font-bold text-white leading-none"
                delay={100}
                duration={1}
                ease="power4.out"
                splitType="chars"
                textAlign="center"
                from={{ opacity: 0, y: 50, filter: "blur(0px)" }}
                to={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            />
        </h1>
    )
}