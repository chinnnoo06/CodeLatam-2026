import { create } from 'zustand'

type ScrollEntry = {
    scrollY: number
    savedAt: number
}

type ScrollRestoreStore = {
    positions: Record<string, ScrollEntry>
    saveScrollPosition: (key: string, y: number) => void
    getScrollPosition: (key: string, ttlMs: number) => number | null
}

export const useScrollRestoreStore = create<ScrollRestoreStore>((set, get) => ({
    positions: {},

    saveScrollPosition: (key, y) =>
        set(state => ({
            positions: {
                ...state.positions,
                [key]: { scrollY: y, savedAt: Date.now() }
            }
        })),

    getScrollPosition: (key, ttlMs) => {
        const entry = get().positions[key]
        if (!entry) return null
        if (Date.now() - entry.savedAt > ttlMs) return null
        return entry.scrollY
    }
}))