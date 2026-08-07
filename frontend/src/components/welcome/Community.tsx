"use client"

import { AcademicCapIcon, ChatBubbleLeftRightIcon, UserPlusIcon } from "@heroicons/react/24/outline"
import Image from "next/image"
import { motion } from "framer-motion"
import { hoverLift, slideInBottomScaleInView, slideInLeftInView, slideInRightInView, staggerContainer, staggerItemScale } from "@/utils/motion"

const features = [
  {
    Icon: UserPlusIcon,
    number: "01",
    title: "Publica y Comparte",
    description:
      "Comparte proyectos, logros, dudas o contenido técnico con otros programadores de LATAM.",
    dark: true,
  },
  {
    Icon: ChatBubbleLeftRightIcon,
    number: "02",
    title: "Interactúa con otros devs",
    description:
      "Recibe comentarios, da likes y crea conexiones reales con personas del mundo tech.",
    dark: false,
  },
  {
    Icon: AcademicCapIcon,
    number: "03",
    title: "Aprende en comunidad",
    description:
      "Descubre tendencias, herramientas y consejos directamente de otros desarrolladores.",
    dark: true,
  },
]

export const Community = () => {
  return (
    <div className="max-w-7xl mx-auto px-5">

      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-10 pb-10 border-b border-[#262626]/25">
        <motion.div {...slideInLeftInView} className="space-y-2.5">
          <div className="flex items-center gap-3">
            <div className="h-px w-8 bg-[#F2A922]" />
            <span className="text-[10px] lg:text-xs font-bold tracking-widest uppercase text-[#262626]/75">
              Comunidad activa
            </span>
          </div>
          <h2 className="text-[2.5rem] lg:text-[3rem] font-bold leading-none tracking-tight text-[#262626]">
            Crece junto a la<br />
            <span className="text-[#F2A922]">comunidad dev</span>
          </h2>
        </motion.div>
        <motion.p {...slideInRightInView} className="text-sm lg:text-base text-[#262626]/75 max-w-sm leading-relaxed lg:text-right">
          CODE LATAM no es solo una bolsa de trabajo. Es donde los developers crecen juntos.
        </motion.p>
      </div>

      <div className="flex flex-col gap-5">
        <div className="flex flex-col md:flex-row gap-5 w-full">
          <motion.div  {...slideInBottomScaleInView} {...hoverLift}
            className="w-full md:w-2/3 group relative overflow-hidden rounded-lg min-h-100 lg:min-h-130 border border-[#262626]/25 hover:border-[#F2A922]/25 hover:shadow-lg transition-[color,border-color,box-shadow] duration-300"
          >
            <Image
              src="/community.webp"
              alt="Equipo de desarrolladores colaborando"
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              priority
            />

            <div className="absolute inset-0 bg-linear-to-t from-[#0B1C26]/95 via-[#0B1C26]/45 to-transparent" />
            <div className="absolute inset-0 bg-linear-to-r from-[#0B1C26]/30 to-transparent" />

            <div className="absolute inset-0 flex flex-col justify-between p-8">

              <div className="flex items-center gap-2 w-fit">
                <div className="h-px w-10 bg-[#F2A922]" />
                <span className="text-[10px] lg:text-xs font-bold tracking-widest uppercase text-[#F2A922]">
                  Nuestra comunidad
                </span>
              </div>

              <div className="space-y-5">
                <div className="space-y-2">
                  <h3 className="text-3xl lg:text-4xl font-bold text-white leading-snug">
                    El hub donde los developers<br />
                    de <span className="text-[#F2A922]">LATAM</span> conectan y crecen
                  </h3>
                  <p className="text-sm lg:text-base text-white/75 max-w-md leading-relaxed">
                    Eliminamos las barreras entre el talento tech latinoamericano y las mejores oportunidades del mercado. Sin intermediarios, sin procesos opacos.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div {...slideInBottomScaleInView}  {...hoverLift}
            className="w-full md:w-1/3 group relative overflow-hidden rounded-lg bg-white p-8 flex flex-col border border-[#262626]/25 hover:border-[#F2A922]/25 hover:shadow-lg transition-[color,border-color,box-shadow] duration-300 "
          >
            <span className="absolute -top-3 -right-1 text-[4rem] lg:text-[5rem] font-black leading-none select-none pointer-events-none text-[#262626]/5"
              aria-hidden
              translate="no"
            >
              DEV
            </span>

            <div className="relative flex-1 flex flex-col justify-center py-6 space-y-3">
              <div className="w-8 h-0.5 bg-[#F2A922]" />
              <h3 className="text-base lg:text-lg font-bold text-[#262626] leading-snug">
                Más que una bolsa de trabajo — una comunidad real
              </h3>
              <p className="text-sm lg:text-base text-[#262626]/75 leading-relaxed">
                Conecta con devs, comparte tu stack, muestra proyectos y aprende de quienes ya lo lograron.
              </p>
            </div>

            <div className="relative flex items-center justify-center py-2">
              <Image
                src="/community.svg"
                alt="Comunidad CODELATAM"
                width={280}
                height={200}
                className="w-full max-w-55 md:max-w-65 h-auto object-contain transition-transform duration-300 group-hover:scale-[1.025]"
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>
        
        <motion.div {...staggerContainer} className="flex flex-col md:flex-row gap-5">
          {features.map((feature) => (
            <motion.div
              key={feature.number}
              variants={staggerItemScale} {...hoverLift}
              className={`group relative overflow-hidden rounded-lg p-8 flex flex-col gap-5 border hover:shadow-lg transition-[color,border-color,box-shadow] duration-300 ${feature.dark
                ? "bg-[#262626] border-white/25 hover:border-[#F2A922]/25"
                : "bg-white border-[#262626]/25 hover:border-[#F2A922]/25"
                }`}
            >
              <span
                className={`absolute -bottom-3 -right-1 text-[4rem] lg:text-[5rem] font-black leading-none select-none pointer-events-none ${feature.dark ? "text-white/5" : "text-[#262626]/5"
                  }`}
                aria-hidden
              >
                {feature.number}
              </span>

              <div className="relative flex items-center justify-between">
                <div className={`w-8 h-8 lg:w-10 lg:h-10 rounded-xl flex items-center justify-center transition-colors duration-300 ${feature.dark
                  ? "bg-white/5 group-hover:bg-[#F2A922]/10"
                  : "bg-[#262626]/5 group-hover:bg-[#F2A922]/10"
                  }`}>
                  <feature.Icon className={`w-4 h-4 lg:w-5 lg:h-5 stroke-2 transition-colors duration-300 ${feature.dark
                    ? "text-white/75 group-hover:text-[#F2A922]"
                    : "text-[#262626]/75 group-hover:text-[#F2A922]"
                    }`}
                  />
                </div>
              </div>

              <div className="relative space-y-2">
                <div className="w-6 h-0.5 bg-[#F2A922]" />
                <h3 className={`text-base lg:text-lg font-bold leading-snug ${feature.dark ? "text-white" : "text-[#262626]"}`}>
                  {feature.title}
                </h3>
                <p className={`text-sm lg:text-base leading-relaxed ${feature.dark ? "text-white/75" : "text-[#262626]/75"}`}>
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>


      </div>
    </div>
  )
}
