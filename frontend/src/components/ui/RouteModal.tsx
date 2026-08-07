"use client"

import React, { useEffect, useState } from 'react'
import { ArrowLeftIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { useLockBodyScroll } from '@/hooks/ui/useLockBodyScroll'

type RouteModalProps = {
    children: React.ReactNode
    title: string
    onClose: () => void
}

export const RouteModal = ({
    children,
    title,
    onClose
}: RouteModalProps) => {

    useLockBodyScroll()

    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        const timeout = setTimeout(() => {
            setIsVisible(true)
        }, 10)

        return () => clearTimeout(timeout)
    }, [])

    const handleClose = () => {
        setIsVisible(false)

        setTimeout(() => {
            onClose()
        }, 300)
    }

    return (
        <div className='fixed inset-0 z-50'>

            <div className={`hidden lg:block absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={handleClose} />

            <button onClick={handleClose} className="hidden lg:block absolute top-5 right-5 text-white hover:text-[#F2A922] cursor-pointer z-50">
                <XMarkIcon className="w-8 h-8" />
            </button>

            <div className="flex lg:items-center lg:justify-center w-full h-full">

                <div className={`w-full h-full bg-white lg:hidden flex flex-col transition-all duration-300 ease-out
                        ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}
                >

                    <div className="relative flex items-center justify-center px-5 py-5 border-b border-[#262626]/25 bg-white rounded-t-xl">
                        <button
                            onClick={handleClose}
                            className="absolute left-4 hover:text-[#F2A922] transition-colors duration-300 cursor-pointer"
                        >
                            <ArrowLeftIcon className="w-5 h-5 lg:w-6 lg:h-6" />
                        </button>

                        <h3 className="text-base lg:text-lg font-semibold">
                            {title}
                        </h3>
                    </div>

                    <div className="flex-1 overflow-y-auto">
                        {children}
                    </div>
                </div>

                <div className={`hidden lg:block relative xl:max-w-[70vw] w-full z-10 px-5 transition-all duration-300 ease-out ${isVisible
                    ? 'opacity-100 scale-100 translate-y-0'
                    : 'opacity-0 scale-95 translate-y-4'
                    }`}
                >
                    {children}
                </div>

            </div>
        </div>
    )
}