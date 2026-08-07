"use client"

import { fourthButton, thirdButton } from "@/utils/styles/button"
import { Link } from "@/lib/I18n/navigation"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import CountUp from "react-countup"
import { motion } from "framer-motion"
import { hoverLift, slideInBottomScaleInView, slideInLeftInView, slideInRightInView, staggerContainer, staggerItemScale } from "@/utils/motion"

const stats = [
  {
    img: "/ourAchievements.svg",
    end: 100000,
    suffix: "+",
    label: "Desarrolladores",
    description: "Más de 100,000 desarrolladores ya han encontrado oportunidades reales en CODELATAM",
    badge: "Comunidad activa",
    number: "01",
  },
  {
    img: "/ourAchievements2.svg",
    end: 10000,
    suffix: "+",
    label: "Empresas",
    description: "Más de 10,000 empresas confían en nuestra plataforma para encontrar talento tech",
    badge: "Empresas verificadas",
    number: "02",
  },
  {
    img: "/ourAchievements3.svg",
    end: 50000,
    suffix: "+",
    label: "Vacantes publicadas",
    description: "Más de 50,000 ofertas publicadas para impulsar tu carrera en tecnología",
    badge: "Oportunidades reales",
    number: "03",
  },
]

export const OurAchievements = () => {
  const [key, setKey] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setKey((k) => k + 1)
        }
      },
      { threshold: 0.3 }
    )
    const el = sectionRef.current
    if (el) observer.observe(el)
    return () => {
      if (el) observer.unobserve(el)
    }
  }, [])

  return (
    <section ref={sectionRef} className="relative">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-10 pb-10 border-b border-[#262626]/25">
          <motion.div {...slideInLeftInView} className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="h-px w-8 bg-[#F2A922]" />
              <span className="text-[10px] lg:text-xs font-bold tracking-widest uppercase text-[#262626]/75">
                Métricas reales
              </span>
            </div>
            <h2 className="text-[2.5rem] lg:text-[3rem] font-bold leading-none tracking-tight text-[#262626]">
              Nuestros Logros
            </h2>
          </motion.div>
          <motion.p {...slideInRightInView} className="text-sm lg:text-base text-[#262626]/75 max-w-sm leading-relaxed lg:text-right">
            Números que demuestran el impacto real de CODE LATAM en la comunidad tech de Latinoamérica.
          </motion.p>
        </div>

        <motion.div {...staggerContainer} className="flex flex-col lg:flex-row gap-5">
          {stats.map((stat) => (
            <motion.div
              key={stat.number}
              variants={staggerItemScale} {...hoverLift}
              className="w-full lg:w-1/3 group relative rounded-lg flex flex-col gap-5 p-8 cursor-default border border-[#262626]/25 hover:border-[#F2A922]/25 hover:shadow-lg transition-[color,border-color,box-shadow] duration-300"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] lg:text-xs font-bold tracking-widest uppercase text-[#262626]/75">
                  {stat.badge}
                </span>
                <div className="h-px w-10 bg-[#F2A922]" />
              </div>

              <span
                className="absolute -bottom-2 right-0 lg:-bottom-3 lg:-right-1 text-[4rem] lg:text-[5rem] font-black leading-none select-none pointer-events-none text-[#262626]/5"
                aria-hidden
              >
                {stat.number}
              </span>

              <div className="relative h-40 lg:h-44 flex items-center justify-center overflow-hidden">
                <Image
                  src={stat.img}
                  alt={stat.label}
                  width={180}
                  height={160}
                  className="relative w-36 lg:w-40 h-auto object-contain transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              <div className="w-8 h-0.5 bg-[#F2A922]" />

              <h3 className="text-4xl lg:text-5xl font-bold text-[#262626] tabular-nums leading-none">
                <CountUp key={key} start={0} end={stat.end} duration={2.2} separator="," />
                <span className="text-[#F2A922]">{stat.suffix}</span>
              </h3>

              <div className="space-y-2">
                <span className="text-base lg:text-lg leading-snug font-bold text-[#262626]">
                  {stat.label}
                </span>
                <p className="text-sm lg:text-base text-[#262626]/75 leading-relaxed">{stat.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div {...slideInBottomScaleInView} {...hoverLift}
          className="mt-5 bg-[#262626] p-8 flex flex-col lg:flex-row items-center justify-between gap-5 rounded-lg border border-white/25 hover:border-[#F2A922]/25 hover:shadow-lg transition-[color,border-color,box-shadow] duration-300"
        >
          <div className="space-y-2 text-center lg:text-left">
            <div className="flex items-center gap-3 justify-center lg:justify-start">
              <div className="h-px w-8 bg-[#F2A922]" />
              <span className="text-[10px] lg:text-xs font-bold tracking-widest uppercase text-white/75">
                Empieza Hoy
              </span>
            </div>
            <h3 className="text-[2rem] lg:text-[2.5rem] font-bold leading-none tracking-tight text-white">
              ¿Listo para unirte<br className="hidden lg:block" /> a la comunidad?
            </h3>
            <p className="text-white/75 text-sm lg:text-base">Crea tu cuenta gratis y empieza hoy mismo.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link href="/login" className={`${thirdButton} py-2.5`}>
              Crear Cuenta Gratis
            </Link>
            <Link href="/jobs" className={`${fourthButton} py-2.5`}>
              Ver Vacantes
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}