import { useEffect, useRef } from "react"

type useContainerInfiteScrollParams = {
    itemsLength: number
    hasNextPage: boolean
    isFetchingNextPage: boolean
    fetchNextPage: () => void
    searchTerm?: string
}

export const useContainerInfiniteScroll = ({ itemsLength, hasNextPage, isFetchingNextPage, fetchNextPage, searchTerm }: useContainerInfiteScrollParams) => {
    const scrollContainerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const container = scrollContainerRef.current

        if (!container) return

        const hasScroll = container.scrollHeight > container.clientHeight

        if (!hasScroll && hasNextPage && !isFetchingNextPage) {
            fetchNextPage()
        }
    }, [itemsLength, hasNextPage, isFetchingNextPage, fetchNextPage])

    useEffect(() => {
        if (searchTerm === undefined) return

        scrollContainerRef.current?.scrollTo({
            top: 0,
            behavior: "auto"
        })
    }, [searchTerm])

    const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
        const { scrollTop, scrollHeight, clientHeight } = e.currentTarget

        const isNearBottom = scrollTop + clientHeight >= scrollHeight - 50

        if (!hasNextPage || isFetchingNextPage) return

        if (isNearBottom) fetchNextPage()
    }

    return {
        scrollContainerRef,
        handleScroll
    }
}
