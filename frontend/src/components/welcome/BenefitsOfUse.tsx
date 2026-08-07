"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { hoverLift, slideInBottomScaleInView, slideInLeftInView, slideInRightInView } from "@/utils/motion"

export const BenefitsOfUse = () => {
  return (
    <>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.04),transparent_55%)]" />
      <div className="max-w-7xl mx-auto px-5">

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10 pb-10 border-b border-white/25">
          <motion.div {...slideInLeftInView} className="space-y-2.5">
            <div className="flex items-center gap-3">
              <div className="h-px w-8 bg-[#F2A922]" />
              <span className="text-[10px] lg:text-xs font-bold tracking-widest uppercase text-white/75">
                Lo que obtienes
              </span>
            </div>
            <h2 className="text-[2.5rem] lg:text-[3rem] font-bold leading-none tracking-tight text-white">
              Lo que necesitas<br />
              para impulsar tu carrera
            </h2>
          </motion.div>
          <motion.p {...slideInRightInView} className="text-sm lg:text-base text-white/75 max-w-sm leading-relaxed md:text-right">
            Una plataforma completa, pensada para desarrolladores que quieren crecer de verdad.
          </motion.p>
        </div>

        <div className="flex flex-col gap-5">
          <motion.div {...slideInBottomScaleInView} {...hoverLift}
            className="group relative overflow-hidden rounded-lg border flex flex-col p-8 min-h-110 bg-[#262626] border-white/25 hover:border-[#F2A922]/25 hover:shadow-lg transition-[color,border-color,box-shadow] duration-300"
          >
            <span className="absolute -bottom-3 -right-1 text-[4rem] lg:text-[5rem] font-black leading-none select-none pointer-events-none text-white/5">
              EMPLEO
            </span>

            <div className="relative z-10 flex items-center justify-between">
              <span className="text-[10px] lg:text-xs font-bold tracking-widest uppercase text-white/75">
                Vacantes verificadas
              </span>
              <div className="h-px w-10 bg-[#F2A922]" />
            </div>

            <div className="relative z-10 flex-1 flex items-center justify-center py-10">
              <Image
                src="/benefitsOfUse.svg"
                alt="Encuentra Trabajo"
                width={400}
                height={250}
                className="w-full max-w-55 md:max-w-65 h-auto object-contain transition-transform duration-300 group-hover:scale-[1.025]"
                loading="lazy"
              />
            </div>

            <div className="relative z-10 space-y-3">
              <div className="w-8 h-0.5 bg-[#F2A922]" />
              <h3 className="text-lg lg:text-xl font-bold leading-snug text-white">
                Encuentra Trabajo
              </h3>
              <p className="text-sm lg:text-base leading-relaxed text-white/75">
                Accede a oportunidades laborales exclusivas para desarrolladores. Vacantes verificadas con salarios transparentes y empresas reales en todo México y LATAM.
              </p>
            </div>
          </motion.div>

          <div className="flex flex-col md:flex-row gap-5">
            <motion.div  {...slideInBottomScaleInView} {...hoverLift}
              className="w-full md:w-1/2 group relative overflow-hidden rounded-lg border flex flex-col p-8 min-h-75 bg-white border-[#262626]/25 hover:border-[#F2A922]/25 hover:shadow-lg transition-[color,border-color,box-shadow] duration-300"
            >
              <span className="absolute -bottom-3 -right-1 text-[4rem] lg:text-[5rem] font-black leading-none select-none pointer-events-none text-[#262626]/10">
                RED
              </span>

              <div className="relative flex items-center justify-between">
                <span className="text-[10px] lg:text-xs font-bold tracking-widest uppercase text-[#262626]/75">
                  Red empresarial
                </span>
                <div className="h-px w-10 bg-[#F2A922]" />
              </div>

              <div className="relative flex-1 flex items-center justify-center py-8">
                <Image
                  src="/benefitsOfUse2.svg"
                  alt="Conecta con Empresas"
                  width={350}
                  height={250}
                  className="w-full max-w-55 md:max-w-65 h-auto object-contain transition-transform duration-300 group-hover:scale-[1.025]"
                  loading="lazy"
                />
              </div>

              <div className="relative space-y-2">
                <div className="w-8 h-0.5 bg-[#F2A922]" />
                <h3 className="text-lg lg:text-xl font-bold leading-snug text-[#262626]">
                  Conecta con Empresas
                </h3>
                <p className="text-sm lg:text-base leading-relaxed text-[#262626]/75">
                  Llega directamente a empresas que buscan perfiles como el tuyo. Sin intermediarios, sin procesos opacos — solo conexiones reales.
                </p>
              </div>
            </motion.div>

            <motion.div {...slideInBottomScaleInView} {...hoverLift}
              className="w-full md:w-1/2 group relative overflow-hidden rounded-lg border flex flex-col p-8 min-h-75 bg-white border-[#262626]/25 hover:border-[#F2A922]/25 hover:shadow-lg transition-[color,border-color,box-shadow] duration-300"
            >
              <span className="absolute -bottom-3 -right-1 text-[4rem] lg:text-[5rem] font-black leading-none select-none pointer-events-none text-[#262626]/5">
                PERFIL
              </span>

              <div className="relative flex items-center justify-between">
                <span className="text-[10px] lg:text-xs font-bold tracking-widest uppercase text-[#262626]/75">
                  Perfil profesional
                </span>
                <div className="h-px w-10 bg-[#F2A922]" />
              </div>

              <div className="relative flex-1 flex items-center justify-center py-8">
                <Image
                  src="/benefitsOfUse3.svg"
                  alt="Crea tu Portafolio"
                  width={350}
                  height={250}
                  className="w-full max-w-55 md:max-w-65 h-auto object-contain transition-transform duration-300 group-hover:scale-[1.025]"
                  loading="lazy"
                />
              </div>

              <div className="relative space-y-2">
                <div className="w-8 h-0.5 bg-[#F2A922]" />
                <h3 className="text-lg lg:text-xl font-bold leading-snug text-[#262626]">
                  Crea tu Portafolio
                </h3>
                <p className="text-sm lg:text-base leading-relaxed text-[#262626]/75">
                  Muestra tus habilidades y proyectos en un perfil profesional diseñado para destacar con las mejores empresas tech.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  )
}
