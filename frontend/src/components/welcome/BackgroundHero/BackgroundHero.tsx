"use client"

import { motion } from "framer-motion"
import { Link } from "@/lib/I18n/navigation"
import { fourthButton, thirdButton } from "@/utils/styles/button"
import { HeroHeadline } from "./HeroHeadline"
import { HeroHeader } from "./HeroHeader"
import { slideInBottom } from "@/utils/motion"
import { HeroCompaniesMarquee } from "./HeroCompaniesMarquee"
import { StarsBackgroundDemo } from "@/components/ui/animations/StarsBackgroundDemo"
import { ArrowRightIcon } from "@heroicons/react/24/outline"

export const BackgroundHero = () => {
  return (
    <div className="relative min-h-dvh w-full overflow-hidden">
      <HeroHeader />
      <StarsBackgroundDemo />

      <div className="relative z-10 flex flex-col h-full min-h-screen px-4 lg:px-12 pt-20 pb-10 gap-8">

        <div className="flex-1 flex flex-col  items-center justify-center text-center gap-4">

          <div className="w-full lg:w-[70%] flex flex-col items-center text-center gap-4">

            <motion.div {...slideInBottom} className="flex items-center gap-3">
              <div className="h-px w-8 bg-[#F2A922]" />
              <span className="text-[#F2A922] text-[10px] lg:text-xs font-bold tracking-[0.3em] uppercase">
                Tu carrera. Tu comunidad.
              </span>
              <div className="h-px w-8 bg-[#F2A922]" />
            </motion.div>

            <HeroHeadline />

            <motion.p {...slideInBottom} className="text-white/70 text-sm lg:text-base leading-relaxed max-w-lg" >
              Conecta con empresas, descubre vacantes verificadas y construye tu carrera junto a la mejor comunidad dev de LATAM.
            </motion.p>

            <motion.div {...slideInBottom} className="flex flex-col sm:flex-row items-center gap-3">
              <Link href="/vacancies" className={`${fourthButton} py-2.5`}>
                Ver vacantes
              </Link>

              <Link
                href="/comuninity"
                className={`group ${thirdButton} py-2.5 flex items-center gap-2`}
              >
                Explorar comunidad
                <ArrowRightIcon className="w-3.5 h-3.5 lg:h-4 lg:w-4 stroke-2 " />
              </Link>
            </motion.div>
          </div>

        </div>
        <HeroCompaniesMarquee />
      </div>
    </div>
  )
}
