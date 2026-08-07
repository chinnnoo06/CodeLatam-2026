"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { hoverLift, slideInBottomInView, slideInBottomScaleInView, slideInLeftInView, slideInRightInView } from "@/utils/motion"

const stats = [
    { value: "100K+", label: "Desarrolladores" },
    { value: "10K+", label: "Empresas" },
    { value: "95%", label: "Colocación" },
]

const roles = [
    "Frontend", "Backend", "Fullstack", "Mobile", "DevOps",
    "Junior", "QA", "UI/UX", "Data Science", "Machine Learning",
    "Cybersecurity", "Cloud", "AI Engineer", "Game Dev",
    "Software Engineer", "Embedded Systems",
]

export const WhoWeAre = () => {
    return (
        <div className="max-w-7xl mx-auto px-5">

            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10 pb-10 border-b border-[#262626]/25">
                <motion.div {...slideInLeftInView} className="space-y-2.5">
                    <div className="flex items-center gap-3">
                        <div className="h-px w-8 bg-[#F2A922]" />
                        <span className="text-[10px] lg:text-xs font-bold tracking-widest uppercase text-[#262626]/75">
                            Quiénes Somos
                        </span>
                    </div>
                    <h2
                        className="text-[2.5rem] lg:text-[3rem] font-bold leading-none tracking-tight text-[#262626]"
                        translate="no"
                    >
                        CODE<span className="text-[#F2A922]">LATAM</span>
                    </h2>
                </motion.div>
                <motion.p {...slideInRightInView} className="text-sm lg:text-base text-[#262626]/75 max-w-sm leading-relaxed md:text-right">
                    La plataforma que conecta desarrolladores con las mejores oportunidades tech en Latinoamérica.
                </motion.p>
            </div>

            <div className="flex flex-col gap-5">
                <motion.div {...slideInBottomScaleInView} {...hoverLift}
                    className="md:col-span-2 md:row-span-2 group relative overflow-hidden rounded-lg min-h-100 lg:min-h-130 border border-[#262626]/25 hover:border-[#F2A922]/25 hover:shadow-lg transition-[color,border-color,box-shadow] duration-300"
                >
                    <Image
                        src="/whoWeAre.webp"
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
                            <div className="space-y-3">
                                <h3 className="text-3xl lg:text-4xl font-bold text-white leading-snug">
                                    Construido por y para<br />
                                    <span className="text-[#F2A922]">desarrolladores</span> de LATAM
                                </h3>
                                <p className="text-sm lg:text-base text-white/75 max-w-md leading-relaxed">
                                    Eliminamos las barreras entre el talento tech latinoamericano y las mejores oportunidades del mercado. Sin intermediarios, sin procesos opacos.
                                </p>
                            </div>

                            <div className="flex items-center gap-6 pt-1 border-t border-white/10">
                                {stats.map((stat) => (
                                    <div key={stat.label} className="pt-5">
                                        <p className="text-xl lg:text-2xl font-bold text-white leading-none">
                                            {stat.value}
                                        </p>
                                        <p className="text-[10px] mt-1 text-white/45 uppercase tracking-wider">
                                            {stat.label}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>

                <div className="flex flex-col md:flex-row gap-5">
                    <motion.div {...slideInBottomScaleInView} {...hoverLift}
                        className="w-full md:w-1/3 group relative overflow-hidden rounded-lg bg-[#262626] p-8 flex flex-col justify-between min-h-50 lg:min-h-0 border border-white/25 hover:border-[#F2A922]/25 hover:shadow-lg transition-[color,border-color,box-shadow] duration-300"
                    >
                        <span
                            className="absolute -top-3 -right-1 text-[4rem] lg:text-[5rem] font-black leading-none select-none pointer-events-none text-white/5"
                            translate="no"
                            aria-hidden
                        >
                            CODE
                        </span>

                        <div className="relative space-y-3">
                            <div className="h-px w-10 bg-[#F2A922]" />
                            <h3 className="text-base lg:text-lg font-bold text-white leading-snug">
                                Nuestra misión
                            </h3>
                            <p className="text-xs lg:text-sm text-white/75 leading-relaxed">
                                Democratizar el acceso a oportunidades tecnológicas en Latinoamérica, conectando talento con empresas que valoran la experiencia real.
                            </p>
                        </div>

                        <div className="relative mt-6 flex items-center gap-5">
                            <span className="text-[10px] lg:text-xs font-bold tracking-widest uppercase text-[#F2A922]">
                                Conectando LATAM
                            </span>
                            <div className="flex-1 h-px bg-[#F2A922]" />
                        </div>
                    </motion.div>

                    <motion.div
                        {...slideInBottomScaleInView} {...hoverLift}
                        className="w-full md:w-2/3 group relative overflow-hidden rounded-lg bg-white border border-[#262626]/25 p-8 flex flex-col gap-5 hover:border-[#F2A922]/25 hover:shadow-lg transition-[color,border-color,box-shadow] duration-300"
                    >
                        <div className="flex items-center justify-between">
                            <p className="text-[10px] lg:text-xs font-bold tracking-widest uppercase text-[#262626]/75">
                                Perfiles bienvenidos
                            </p>
                            <div className="h-px w-10 bg-[#F2A922]" />
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {roles.map((role) => (
                                <span
                                    key={role}
                                    className="text-xs lg:text-sm font-semibold px-2.5 py-1 bg-[#262626]/5 text-[#262626]/75 rounded-md border border-[#262626]/[0.07] tracking-wide hover:bg-[#F2A922]/10 hover:border-[#F2A922]/25 hover:text-[#262626] transition-colors duration-300 cursor-default"
                                >
                                    {role}
                                </span>
                            ))}
                        </div>

                        <p className="text-xs lg:text-sm text-[#262626]/75 leading-relaxed mt-auto pt-2 border-t border-[#262626]/25">
                            Al iniciar sesión aceptas los{" "}
                            <span className="underline underline-offset-2 cursor-pointer hover:text-[#262626]/70 transition-colors">
                                términos y condiciones
                            </span>{" "}
                            de{" "}
                            <span translate="no" className="font-medium text-[#262626]/55">
                                CODEMX
                            </span>
                            .
                        </p>
                    </motion.div>
                </div>

            </div>
        </div>
    )
}
