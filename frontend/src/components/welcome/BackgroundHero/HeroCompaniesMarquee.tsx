"use client"

import { motion } from "framer-motion"
import { CompanyMarqueeCard } from "./CompanyMarqueeCard"
import { Marquee } from "@/components/ui/animations/Marquee"

import {
    SiGoogle,
    SiNetflix,
    SiSpotify,
    SiUber,
    SiAirbnb,
    SiNubank,
    SiGithub,
    SiCloudflare,
} from "react-icons/si"
import { slideInBottom } from "@/utils/motion"

export const HeroCompaniesMarquee = () => {

    const companies = [
        {
            name: "Google",
            logo: SiGoogle,
            color: "#4285F4",
            description: "Cloud, AI y productos globales",
        },
        {
            name: "Netflix",
            logo: SiNetflix,
            color: "#E50914",
            description: "Streaming y plataformas distribuidas",
        },
        {
            name: "Spotify",
            logo: SiSpotify,
            color: "#1DB954",
            description: "Experiencias musicales impulsadas por datos",
        },
        {
            name: "Uber",
            logo: SiUber,
            color: "#FFFFFF",
            description: "Movilidad y sistemas en tiempo real",
        },
        {
            name: "Airbnb",
            logo: SiAirbnb,
            color: "#FF5A5F",
            description: "Marketplace global de hospedaje",
        },
        {
            name: "Nu",
            logo: SiNubank,
            color: "#8A05BE",
            description: "La nueva generación financiera",
        },
        {
            name: "GitHub",
            logo: SiGithub,
            color: "#FFFFFF",
            description: "Colaboración y desarrollo open source",
        },
        {
            name: "Cloudflare",
            logo: SiCloudflare,
            color: "#F38020",
            description: "Seguridad y performance web global",
        },
    ]

    return (
        <motion.div {...slideInBottom} className="relative flex flex-col w-full overflow-hidden border-t border-white/10 pt-8 gap-5">

            <div className="flex items-center justify-center gap-3">
                <div className="h-px w-10 bg-white/70" />

                <span className="text-[10px] lg:text-xs uppercase tracking-widest font-semibold text-white/70">
                    Empresas donde trabajan nuestros devs
                </span>

                <div className="h-px w-10 bg-white/70" />
            </div>

            <Marquee pauseOnHover className="[--duration:35s] gap-4">
                {companies.map((company) => (
                    <CompanyMarqueeCard
                        key={company.name}
                        {...company}
                    />
                ))}

            </Marquee>
        </motion.div>
    )
}