"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Link } from "@/lib/I18n/navigation"
import { fourthButton, thirdButton } from "@/utils/styles/button"
import { slideInBottom, staggerContainerOnLoad, staggerItem, staggerItemScale } from "@/utils/motion"
import { HeroCompaniesMarquee } from "./HeroCompaniesMarquee"
import { StarsBackgroundDemo } from "@/components/ui/animations/StarsBackgroundDemo"
import { ArrowRightIcon, CheckBadgeIcon } from "@heroicons/react/24/outline"

const trustAvatars = [
  "/avatars/avatar-1.jpg",
  "/avatars/avatar-2.jpg",
  "/avatars/avatar-3.jpg",
  "/avatars/avatar-4.jpg",
]

export const BackgroundHero = () => {
  return (
    <div className="relative w-full overflow-hidden">
      <StarsBackgroundDemo />

      <motion.div {...staggerContainerOnLoad} className="relative z-10 flex flex-col min-h-[clamp(640px,100dvh,800px)] px-5 pt-28 lg:pt-32 pb-10 gap-12 lg:gap-16 max-w-7xl mx-auto">

        <div className="flex-1 flex flex-col lg:flex-row items-center gap-12 lg:gap-10">

          <div className="lg:flex-1 flex flex-col items-center text-center lg:items-start lg:text-left gap-5">

            <motion.div variants={staggerItem} className="flex items-center gap-3">
              <div className="h-px w-8 bg-[#F2A922]" />
              <span className="text-[#F2A922] text-[10px] lg:text-xs font-bold tracking-[0.3em] uppercase"></span>
              <span className="text-xs lg:text-sm font-medium text-white/75">
                Tu carrera. Tu comunidad.
              </span>
              <div className="h-px w-8 bg-[#F2A922]" />
            </motion.div>

            <motion.h1 variants={staggerItem}
              className="flex flex-col text-[2.75rem] sm:text-[3.25rem] lg:text-[3.5rem] hero:text-[4.25rem] font-bold leading-[1.05] tracking-tight"
            >
              <span className="block text-white">Impulsa tu carrera</span>
              <span className="block text-[#F2A922]">dev en LATAM.</span>
            </motion.h1>

            <motion.p variants={staggerItem} className="text-white/75 text-sm lg:text-base leading-relaxed max-w-lg">
              Conecta con empresas, descubre vacantes verificadas y crece junto a la mejor comunidad dev de Latinoamérica.
            </motion.p>

            <motion.div variants={staggerItem} className="flex flex-col sm:flex-row items-center gap-3">
              <Link href="/vacancies" className={`group ${thirdButton} py-2.5 px-5 flex items-center gap-2`}>
                Ver vacantes
                <ArrowRightIcon className="w-3.5 h-3.5 lg:h-4 lg:w-4 stroke-2 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>

              <Link href="/comuninity" className={`${fourthButton} py-2.5 px-5`}>
                Explorar comunidad
              </Link>
            </motion.div>

            <motion.div variants={staggerItem} className="flex items-center gap-3">
              <div className="flex -space-x-2.5">
                {trustAvatars.map((src, i) => (
                  <Image
                    key={src}
                    src={src}
                    alt={`Desarrollador miembro de la comunidad ${i + 1}`}
                    width={32}
                    height={32}
                    className="h-8 w-8 rounded-full object-cover ring-2 ring-[#262626]"
                  />
                ))}
              </div>
              <p className="text-xs lg:text-sm text-white/60">
                <span className="font-semibold text-white">+100K devs</span> ya forman parte
              </p>
            </motion.div>
          </div>

          <motion.div variants={staggerItemScale} className="relative w-full max-w-md lg:max-w-lg mx-auto">
            <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-[radial-gradient(circle_at_70%_30%,rgba(242,169,34,0.22),transparent_60%)] blur-2xl" />

            <div className="relative aspect-3/2 overflow-hidden rounded-lg ring-1 ring-white/10 shadow-[0_24px_70px_-20px_rgba(0,0,0,0.8)]">
              <Image
                src="/mainImage.webp"
                alt="Comunidad de desarrolladores de LATAM colaborando"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#0B0B0B]/80 via-transparent to-[#0B0B0B]/10" />

              <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-lg border border-white/15 bg-black/45 backdrop-blur-md px-3 py-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span className="text-[10px] lg:text-xs font-medium text-white">1,240 vacantes activas</span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-white/5 backdrop-blur-md px-5 py-3">
                <div className="flex items-center gap-2.5">
                  <CheckBadgeIcon className="h-5 w-5 text-[#F2A922]" />
                  <span className="text-xs lg:text-sm font-medium text-white">Empresas verificadas</span>
                </div>
                <span className="text-base lg:text-lg font-bold text-white leading-none">
                  95<span className="text-[#F2A922]">%</span>
                  <span className="block text-[8px] lg:text-[10px] font-medium uppercase tracking-wider text-white/75">colocación</span>
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        <HeroCompaniesMarquee />
      </motion.div>
    </div>
  )
}