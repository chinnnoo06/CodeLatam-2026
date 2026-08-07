import React, { useEffect, useRef } from 'react'

type useWindowInfiniteScrollProps = {
    fetchNextPage: () => Promise<any>
    hasNextPage: boolean
    isFetchingNextPage: boolean
    itemsLength: number
    rootMargin?: number
}


export const useWindowInfiniteScroll = ({ fetchNextPage, hasNextPage, isFetchingNextPage, itemsLength, rootMargin = 300 }: useWindowInfiniteScrollProps) => {
    const isFetchingRef = useRef(false)

    useEffect(() => {
        isFetchingRef.current = isFetchingNextPage
    }, [isFetchingNextPage])

     useEffect(() => {
        if (!hasNextPage || isFetchingNextPage) return

        const hasScroll = document.documentElement.scrollHeight > window.innerHeight

        if (!hasScroll) fetchNextPage()
    }, [itemsLength, hasNextPage, isFetchingNextPage, fetchNextPage])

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
