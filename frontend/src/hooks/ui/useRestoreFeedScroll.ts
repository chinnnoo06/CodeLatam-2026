import { useScrollRestoreStore } from '@/stores/feedScrollStore'
import { useEffect, useRef } from 'react'

const DEFAULT_TTL = 5 * 60 * 1000

export const useRestoreScroll = (key: string, itemsLength: number, ttlMs: number = DEFAULT_TTL) => {
    const saveScrollPosition = useScrollRestoreStore(s => s.saveScrollPosition)
    const getScrollPosition = useScrollRestoreStore(s => s.getScrollPosition)
    const hasAttempted = useRef(false)

    const lastScrollY = useRef(0)
    const currScrollY = useRef(0)

    useEffect(() => {
        const onScroll = () => {
            lastScrollY.current = currScrollY.current
            currScrollY.current = window.scrollY
        }
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => {
        return () => {
            const y = currScrollY.current === 0 && lastScrollY.current > 0
                ? lastScrollY.current
                : currScrollY.current
            saveScrollPosition(key, y)
        }
    }, [key, saveScrollPosition])

    useEffect(() => {
        if (hasAttempted.current) return
        if (itemsLength === 0) return

        hasAttempted.current = true

        const savedY = getScrollPosition(key, ttlMs)
        if (savedY === null) return

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                window.scrollTo({ top: savedY, behavior: 'auto' })
            })
        })
    }, [key, itemsLength, ttlMs, getScrollPosition])
}