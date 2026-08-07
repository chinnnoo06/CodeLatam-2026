"use client"

import { motion } from "framer-motion"
import { Link } from "@/lib/I18n/navigation"
import { fourthButton, thirdButton } from "@/utils/styles/button"
import { hoverLift, slideInBottomInView, slideInBottomScaleInView, slideInRightInView, staggerContainer, staggerItemScale } from "@/utils/motion"
import {
  ArrowRightIcon,
  CheckBadgeIcon,
  RocketLaunchIcon,
  UsersIcon,
} from "@heroicons/react/24/outline"

const benefits = [
  {
    Icon: UsersIcon,
    number: "01",
    title: "Talento verificado",
    description: "Accede a miles de desarrolladores con perfiles reales y stacks comprobables.",
  },
  {
    Icon: RocketLaunchIcon,
    number: "02",
    title: "Publica en minutos",
    description: "Crea tu primera vacante en pocos pasos y empieza a recibir postulaciones hoy.",
  },
  {
    Icon: CheckBadgeIcon,
    number: "03",
    title: "Contacto directo",
    description: "Habla directo con los candidatos. Sin intermediarios, sin procesos opacos.",
  },
]

export const ForCompanies = () => {
  return (
    <div className="max-w-7xl mx-auto px-5">
      <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-5 lg:items-center">
        <motion.div  {...slideInBottomScaleInView} className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="h-px w-8 bg-[#F2A922]" />
            <span className="text-[10px] lg:text-xs font-bold tracking-widest uppercase text-[#F2A922]">
              Para empresas
            </span>
          </div>

          <div className="space-y-5">

            <h2 className="text-[2.5rem] lg:text-[3rem] font-bold leading-none tracking-tight text-white">
              ¿Eres una empresa y quieres
              <br className="hidden lg:block" />{" "}
              <span className="text-[#F2A922]">ser parte de la plataforma?</span>
            </h2>

            <p className="text-sm lg:text-base text-white/75 leading-relaxed max-w-md">
              Regístrate y encuentra al mejor talento dev de Latinoamérica. Publica
              vacantes, conecta con candidatos verificados y haz crecer tu equipo tech.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Link
              href="/register/company"
              className={`group ${thirdButton} py-2.5 flex items-center justify-center gap-2`}
            >
              Registra tu empresa
              <ArrowRightIcon className="w-3.5 h-3.5 lg:h-4 lg:w-4 stroke-2 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>

            <Link href="/login" className={`${fourthButton} py-2.5`}>
              Ya tengo cuenta
            </Link>
          </div>
        </motion.div>

        <motion.div {...staggerContainer} className="flex flex-col gap-3 lg:gap-5">
          {benefits.map((benefit) => (
            <motion.div
              key={benefit.title}
              variants={staggerItemScale} {...hoverLift}
              className="group relative overflow-hidden flex items-center gap-5 rounded-lg border border-white/25  p-8 transition-colors duration-300 hover:border-[#F2A922]/25 hover:bg-white/5"
            >
              <span className="absolute -bottom-3 -right-1 text-[4rem] lg:text-[5rem] font-black leading-none select-none pointer-events-none text-white/5" aria-hidden>
                {benefit.number}
              </span>

              <div className="flex w-8 h-8 lg:w-10 lg:h-10 shrink-0 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10 transition-colors duration-300 group-hover:bg-[#F2A922]/10 group-hover:ring-[#F2A922]/25">
                <benefit.Icon className="w-4 h-4 lg:w-5 lg:h-5 stroke-2 text-white/75 transition-colors duration-300 group-hover:text-[#F2A922]" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base lg:text-lg font-bold leading-snug text-white">
                  {benefit.title}
                </h3>
                <p className="text-sm lg:text-base leading-relaxed text-white/75">
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
