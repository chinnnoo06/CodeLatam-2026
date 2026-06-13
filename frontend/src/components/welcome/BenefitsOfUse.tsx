"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { slideInBottomInView } from "@/utils/motion"

const benefits = [
  {
    image: "/benefitsOfUse.svg",
    imgW: 400,
    imgH: 250,
    imgClass: "w-full max-w-[320px] lg:max-w-[350px]",
    title: "Encuentra Trabajo",
    description:
      "Accede a oportunidades laborales exclusivas para desarrolladores. Vacantes verificadas con salarios transparentes y empresas reales en todo México y LATAM.",
    tag: "Vacantes verificadas",
    number: "01",
  },
  {
    image: "/benefitsOfUse2.svg",
    imgW: 350,
    imgH: 200,
    imgClass: "w-full max-w-[220px] lg:max-w-[250px]",
    title: "Conecta con Empresas",
    description:
      "Llega directamente a empresas que buscan perfiles como el tuyo. Sin intermediarios, sin procesos opacos — solo conexiones reales.",
    tag: "Red empresarial",
    number: "02",
  },
  {
    image: "/benefitsOfUse3.svg",
    imgW: 350,
    imgH: 200,
    imgClass: "w-full max-w-[220px] lg:max-w-[250px]",
    title: "Crea tu Portafolio",
    description:
      "Muestra tus habilidades y proyectos en un perfil profesional diseñado para destacar frente a las mejores empresas tech de la región.",
    tag: "Perfil profesional",
    number: "03",
  },
]

export const BenefitsOfUse = () => {
  return (
    <div className="max-w-6xl mx-auto px-4">

      <motion.div  {...slideInBottomInView}
        className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16 pb-12 border-b border-[#262626]/15"
      >
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-px w-8 bg-[#F2A922]" />
            <span className="text-[10px] lg:text-xs font-bold tracking-widest uppercase text-[#262626]/75">
              Lo que obtienes
            </span>
          </div>
          <h2 className="text-[2.5rem] lg:text-[3rem] font-bold leading-none tracking-tight text-[#262626]">
            Todo lo que necesitas<br />
            para impulsar tu carrera
          </h2>
        </div>
        <p className="text-sm lg:text-base text-[#262626]/75 max-w-sm leading-relaxed lg:text-right">
          Una plataforma completa, pensada para desarrolladores que quieren crecer de verdad.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5">
        <motion.div {...slideInBottomInView}
          className="group relative overflow-hidden rounded-lg border lg:row-span-2 flex flex-col p-8 min-h-110 bg-[#262626] border-white/25 hover:border-[#F2A922]/25 transition-colors duration-200"
        >
          <span className="absolute -bottom-8 -right-5 text-[12rem] lg:text-[14rem] font-black leading-none select-none pointer-events-none text-white/5">
            01
          </span>

          <div className="relative z-10 flex items-center justify-between">
            <span className="text-[10px] lg:text-xs font-bold tracking-widest uppercase text-white/70">
              {benefits[0].tag}
            </span>
            <div className="h-px w-10 bg-[#F2A922]" />
          </div>

          <div className="relative z-10 flex-1 flex items-center justify-center py-10">
            <Image
              src={benefits[0].image}
              alt={benefits[0].title}
              width={benefits[0].imgW}
              height={benefits[0].imgH}
              className={`${benefits[0].imgClass} h-auto object-contain transition-transform duration-200 group-hover:scale-[1.025]`}
              loading="lazy"
            />
          </div>

          <div className="relative z-10 space-y-3">
            <div className="w-8 h-0.5 bg-[#F2A922]" />
            <h3 className="text-lg lg:text-xl font-bold leading-snug text-white">
              {benefits[0].title}
            </h3>
            <p className="text-sm lg:text-base leading-relaxed text-white/70">
              {benefits[0].description}
            </p>
          </div>
        </motion.div>

        <motion.div  {...slideInBottomInView}
          className="group relative overflow-hidden rounded-lg border flex flex-col p-8 min-h-75 bg-white border-[#262626]/25 hover:border-[#F2A922]/25 transition-colors duration-200"
        >

          <span className="absolute -bottom-5 -right-3 lg:-bottom-8 lg:-right-5 text-[8rem] lg:text-[10rem] font-black leading-none select-none pointer-events-none text-[#262626]/5">
            02
          </span>

          <div className="relative flex items-center justify-between">
            <span className="text-[10px] lg:text-xs font-bold tracking-widest uppercase text-[#262626]/75">
              {benefits[1].tag}
            </span>
            <div className="h-px w-10 bg-[#F2A922]" />
          </div>

          <div className="relative flex-1 flex items-center justify-center py-8">
            <Image
              src={benefits[1].image}
              alt={benefits[1].title}
              width={benefits[1].imgW}
              height={benefits[1].imgH}
              className={`${benefits[1].imgClass} h-auto object-contain transition-transform duration-200 group-hover:scale-[1.025]`}
              loading="lazy"
            />
          </div>

          <div className="relative space-y-2">
            <div className="w-8 h-0.5 bg-[#F2A922]" />
            <h3 className="text-lg lg:text-xl font-bold leading-snug text-[#262626]">
              {benefits[1].title}
            </h3>
            <p className="text-sm lg:text-base leading-relaxed text-[#262626]/75">
              {benefits[1].description}
            </p>
          </div>
        </motion.div>

        <motion.div {...slideInBottomInView}
          className="group relative overflow-hidden rounded-lg border flex flex-col p-8 min-h-75 bg-white border-[#262626]/25 hover:border-[#F2A922]/25 transition-colors duration-200"
        >
          <span className="absolute -bottom-5 -right-3 lg:-bottom-8 lg:-right-5 text-[8rem] lg:text-[10rem] font-black leading-none select-none pointer-events-none text-[#262626]/5">
            03
          </span>

          <div className="relative flex items-center justify-between">
            <span className="text-[10px] lg:text-xs font-bold tracking-widest uppercase text-[#262626]/75">
              {benefits[2].tag}
            </span>
            <div className="h-px w-10 bg-[#F2A922]" />
          </div>

          <div className="relative flex-1 flex items-center justify-center py-8">
            <Image
              src={benefits[2].image}
              alt={benefits[2].title}
              width={benefits[2].imgW}
              height={benefits[2].imgH}
              className={`${benefits[2].imgClass} h-auto object-contain transition-transform duration-200 group-hover:scale-[1.025]`}
              loading="lazy"
            />
          </div>

          <div className="relative space-y-2">
            <div className="w-8 h-0.5 bg-[#F2A922]" />
            <h3 className="text-lg lg:text-xl font-bold leading-snug text-[#262626]">
              {benefits[2].title}
            </h3>
            <p className="text-sm lg:text-base leading-relaxed text-[#262626]/75">
              {benefits[2].description}
            </p>
          </div>
        </motion.div>

      </div>
    </div>
  )
}
