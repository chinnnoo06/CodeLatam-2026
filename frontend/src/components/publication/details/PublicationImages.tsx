"use client"

import { getImagePublicationUrl } from '@/utils/media'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline'
import { Swiper, SwiperSlide } from "swiper/react"
import { useRef, useState, useEffect } from 'react'
import type { Swiper as SwiperType } from 'swiper'
import "swiper/css"

type PublicationImagesProps = {
    imagesPublication: string[]
    isGrid?: boolean
    useBackendUrl?: boolean
    fillContainer?: boolean
}

export const PublicationImages = ({
    imagesPublication,
    isGrid = false,
    useBackendUrl = false,
    fillContainer = false
}: PublicationImagesProps) => {
    const swiperRef = useRef<SwiperType | null>(null)
    const [currentIndex, setCurrentIndex] = useState(0)
    const [aspectRatio, setAspectRatio] = useState<string>("1 / 1")
    const canLoop = imagesPublication.length > 1

    useEffect(() => {
        if (isGrid || fillContainer || !imagesPublication[0]) return
        const firstSrc = useBackendUrl
            ? getImagePublicationUrl(imagesPublication[0])
            : imagesPublication[0]
        if (!firstSrc) return
        const img = new Image()
        img.onload = () => {
            const ratio = img.naturalWidth / img.naturalHeight
            const clamped = Math.min(Math.max(ratio, 4 / 5), 1.91 / 1)
            setAspectRatio(`${clamped} / 1`)
        }
        img.src = firstSrc
    }, [imagesPublication, isGrid, fillContainer, useBackendUrl])

    // Imagen que siempre llena el ancho y se centra verticalmente
    // Si sobra alto → se recorta arriba/abajo (centrado)
    // Si falta alto → se muestra todo con fondo negro
    const CenteredImage = ({ src }: { src: string }) => (
        <div className="relative w-full h-full overflow-hidden">
            <img
                src={src}
                style={{
                    position: 'absolute',
                    width: '100%',
                    height: 'auto',
                    top: '50%',
                    left: '0',
                    transform: 'translateY(-50%)',
                }}
            />
        </div>
    )

    // GRID — siempre cuadrado, object-cover clásico
    if (isGrid) {
        return (
            <div className="relative w-full h-full overflow-hidden">
                <Swiper
                    loop={canLoop}
                    onSwiper={(swiper) => (swiperRef.current = swiper)}
                    onSlideChange={(swiper) => setCurrentIndex(swiper.realIndex)}
                    className="w-full h-full"
                >
                    {imagesPublication.map((img, i) => (
                        <SwiperSlide key={i} className="w-full h-full">
                            <img
                                src={useBackendUrl ? getImagePublicationUrl(img) : img}
                                className="w-full h-full object-cover"
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>
                <Controls imagesPublication={imagesPublication} swiperRef={swiperRef} currentIndex={currentIndex} isGrid={isGrid} />
            </div>
        )
    }

    // DETAIL MODAL — padre impone el contenedor, imagen llena ancho y se centra en alto
    if (fillContainer) {
        return (
            <div className="relative w-full h-full bg-black">
                <Swiper
                    loop={canLoop}
                    onSwiper={(swiper) => (swiperRef.current = swiper)}
                    onSlideChange={(swiper) => setCurrentIndex(swiper.realIndex)}
                    className="w-full h-full"
                >
                    {imagesPublication.map((img, i) => (
                        <SwiperSlide key={i} className="w-full h-full">
                            <CenteredImage src={useBackendUrl ? getImagePublicationUrl(img) : img} />
                        </SwiperSlide>
                    ))}
                </Swiper>
                <Controls imagesPublication={imagesPublication} swiperRef={swiperRef} currentIndex={currentIndex} isGrid={isGrid} />
            </div>
        )
    }

    // FEED CARD — aspect ratio dinámico (clamp IG: 4:5 ~ 1.91:1), imagen llena ancho y centra en alto
    return (
        <div
            className="relative w-full bg-black overflow-hidden"
            style={{ aspectRatio }}
        >
            <Swiper
                loop={canLoop}
                onSwiper={(swiper) => (swiperRef.current = swiper)}
                onSlideChange={(swiper) => setCurrentIndex(swiper.realIndex)}
                className="w-full h-full"
            >
                {imagesPublication.map((img, i) => (
                    <SwiperSlide key={i} className="w-full h-full">
                        <CenteredImage src={useBackendUrl ? getImagePublicationUrl(img) : img} />
                    </SwiperSlide>
                ))}
            </Swiper>
            <Controls imagesPublication={imagesPublication} swiperRef={swiperRef} currentIndex={currentIndex} isGrid={isGrid} />
        </div>
    )
}

type ControlsProps = {
    imagesPublication: string[]
    swiperRef: React.RefObject<SwiperType | null>
    currentIndex: number
    isGrid: boolean
}

function Controls({ imagesPublication, swiperRef, currentIndex, isGrid }: ControlsProps) {
    if (imagesPublication.length <= 1) return null

    return (
        <>
            <button
                type="button"
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); swiperRef.current?.slidePrev() }}
                className={`absolute left-2 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 rounded-full transition-all duration-300 cursor-pointer z-10 text-white ${isGrid ? 'p-1 lg:p-1.5' : 'p-1 lg:p-2'}`}
            >
                <ChevronLeftIcon className={`${isGrid ? 'w-3.5 h-3.5 lg:w-4 lg:h-4' : 'w-4.5 h-4.5 lg:w-5 lg:h-5'} stroke-2`} />
            </button>

            <button
                type="button"
                onClick={(e) => { e.preventDefault(); e.stopPropagation(); swiperRef.current?.slideNext() }}
                className={`absolute right-2 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 rounded-full transition-all duration-300 cursor-pointer z-10 text-white ${isGrid ? 'p-1 lg:p-1.5' : 'p-1 lg:p-2'}`}
            >
                <ChevronRightIcon className={`${isGrid ? 'w-3.5 h-3.5 lg:w-4 lg:h-4' : 'w-4.5 h-4.5 lg:w-5 lg:h-5'} stroke-2`} />
            </button>

            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center justify-center gap-2 z-10">
                {imagesPublication.map((_, idx) => (
                    <button
                        key={idx}
                        type="button"
                        onClick={(e) => { e.preventDefault(); e.stopPropagation(); swiperRef.current?.slideToLoop(idx) }}
                        className={`transition-all duration-300 rounded-full cursor-pointer ${isGrid ? 'w-1 h-1 lg:w-1.5 lg:h-1.5' : 'w-1.5 h-1.5 lg:w-2 lg:h-2'} ${idx === currentIndex ? 'bg-[#F2A922]' : 'bg-white/50 hover:bg-[#F2A922]/70'}`}
                    />
                ))}
            </div>
        </>
    )
}