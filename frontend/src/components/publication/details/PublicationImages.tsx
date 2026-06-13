"use client"

import { getImagePublicationUrl } from '@/utils/media'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline'
import { Swiper, SwiperSlide } from "swiper/react"
import { useRef, useState } from 'react'
import type { Swiper as SwiperType } from 'swiper'
import "swiper/css"

type PublicationImagesProps = {
    imagesPublication: string[]
    isGrid?: boolean
    useBackendUrl?: boolean
}

export const PublicationImages = ({ imagesPublication, isGrid = false, useBackendUrl = false }: PublicationImagesProps) => {
    const swiperRef = useRef<SwiperType | null>(null)
    const [currentIndex, setCurrentIndex] = useState(0)
    const canLoop = imagesPublication.length > 1

    return (
        <>
            <Swiper
                loop={canLoop}
                onSwiper={(swiper) => (swiperRef.current = swiper)}
                onSlideChange={(swiper) => setCurrentIndex(swiper.realIndex)}
                className="w-full h-full"
            >
                {imagesPublication.map((img, i) => (
                    <SwiperSlide key={i}>
                        <img
                            src={useBackendUrl ? getImagePublicationUrl(img) : img}
                            className={`${isGrid ? 'object-cover' : 'object-cover lg:object-contain xl:object-cover'} w-full h-full`}
                        />
                    </SwiperSlide>
                ))}
            </Swiper>

            {imagesPublication.length > 1 && (
                <>
                    <button
                        type="button"
                        onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            swiperRef.current?.slidePrev()
                        }}
                        className={`absolute left-2 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 rounded-full transition-all duration-200 cursor-pointer z-10 text-white ${isGrid ? 'p-1 lg:p-1.5' : 'p-1 lg:p-2'}`}
                    >
                        <ChevronLeftIcon className={`${isGrid ? 'w-3.5 h-3.5 lg:w-4 lg:h-4' : 'w-4.5 h-4.5 lg:w-5 lg:h-5'} stroke-2`} />
                    </button>

                    <button
                        type="button"
                        onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            swiperRef.current?.slideNext()
                        }}
                        className={`absolute right-2 top-1/2 -translate-y-1/2 bg-white/30 hover:bg-white/50 rounded-full transition-all duration-200 cursor-pointer z-10 text-white ${isGrid ? 'p-1 lg:p-1.5' : 'p-1 lg:p-2'}`}
                    >
                        <ChevronRightIcon className={`${isGrid ? 'w-3.5 h-3.5 lg:w-4 lg:h-4' : 'w-4.5 h-4.5 lg:w-5 lg:h-5'} stroke-2`} />
                    </button>
                </>
            )}

            {imagesPublication.length > 1 && (
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center justify-center gap-2 z-10">
                    {imagesPublication.map((_, idx) => (
                        <button
                            key={idx}
                            type="button"
                            onClick={(e) => {
                                e.preventDefault()
                                e.stopPropagation()
                                swiperRef.current?.slideToLoop(idx)
                            }}
                            className={`transition-all duration-200 rounded-full cursor-pointer ${isGrid ? 'w-1 h-1 lg:w-1.5 lg:h-1.5' : 'w-1.5 h-1.5 lg:w-2 lg:h-2'} ${idx === currentIndex
                                    ? 'bg-[#F2A922]'
                                    : 'bg-white/50 hover:bg-[#F2A922]/70'
                                }`}
                        />
                    ))}
                </div>
            )}
        </>
    )
}