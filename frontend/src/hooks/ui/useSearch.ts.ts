import { useEffect, useState } from "react"

export const useSearch = (delay: number = 350) => {
    const [searchTerm, setSearchTerm] = useState("")
    const [debouncedSearch, setDebouncedSearch] = useState("")

    useEffect(() => {
        const timer = setTimeout(() => setDebouncedSearch(searchTerm), delay)
        return () => clearTimeout(timer)
    }, [searchTerm, delay])

    return { searchTerm, setSearchTerm, debouncedSearch }
}