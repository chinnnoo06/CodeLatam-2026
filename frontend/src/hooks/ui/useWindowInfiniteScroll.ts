import React, { useEffect, useRef } from 'react'

type useWindowInfiniteScrollProps = {
    fetchNextPage: () => Promise<any>
    hasNextPage: boolean
    isFetchingNextPage: boolean
    rootMargin?: number
}


export const useWindowInfiniteScroll = ({ fetchNextPage, hasNextPage, isFetchingNextPage, rootMargin = 300 }: useWindowInfiniteScrollProps) => {
    const isFetchingRef = useRef(false)

    useEffect(() => {
        isFetchingRef.current = isFetchingNextPage
    }, [isFetchingNextPage])

    useEffect(() => {
        const handleScroll = async () => {
            if (!hasNextPage || isFetchingRef.current) return

            const scrollTop = window.scrollY
            const clientHeight = window.innerHeight
            const scrollHeight = document.documentElement.scrollHeight

            const isNearBottom = scrollTop + clientHeight >= scrollHeight - rootMargin

            if (!isNearBottom) return

            isFetchingRef.current = true
            await fetchNextPage()
        }

        window.addEventListener("scroll", handleScroll, { passive: true })

        return () => {
            window.removeEventListener("scroll", handleScroll)
        }
    }, [fetchNextPage, hasNextPage, rootMargin])
}
