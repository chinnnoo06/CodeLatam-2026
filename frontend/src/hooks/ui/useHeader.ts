import { usePathname } from "@/lib/I18n/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

export const useHeader = (sectionIds: string[] = [], offset = 100) => {
    const pathname = usePathname()

    const [menuVisible, setMenuVisible] = useState(false);
    const [activeSection, setActiveSection] = useState<string>("")

    const desktopModalRef = useRef<HTMLDivElement>(null);
    const mobileModalRef = useRef<HTMLDivElement>(null);

    const hamburgerRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        setMenuVisible(false)
    }, [pathname])

    useEffect(() => {
        const media = window.matchMedia("(min-width: 1024px)")

        const handleChange = () => {
            if (media.matches) {
                setMenuVisible(false)
            }
        }

        media.addEventListener("change", handleChange)

        return () => {
            media.removeEventListener("change", handleChange)
        }
    }, [])

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (!menuVisible) return

            const target = e.target as Node

            const clickedDesktopModal = desktopModalRef.current?.contains(target)
            const clickedMobileModal = mobileModalRef.current?.contains(target)
            const clickedButton = hamburgerRef.current?.contains(target)

            if (
                !clickedDesktopModal &&
                !clickedMobileModal &&
                !clickedButton
            ) {
                setMenuVisible(false)
            }
        }

        document.addEventListener("click", handleClickOutside)

        return () => {
            document.removeEventListener("click", handleClickOutside)
        }
    }, [menuVisible])

    // Scroll-spy: highlight the section currently under the header.
    const sectionKey = sectionIds.join(",")

    useEffect(() => {
        const ids = sectionKey ? sectionKey.split(",") : []
        if (!ids.length) return

        const handleScroll = () => {
            const atBottom =
                window.innerHeight + window.scrollY >=
                document.documentElement.scrollHeight - 2

            if (atBottom) {
                setActiveSection(ids[ids.length - 1] ?? "")
                return
            }

            const scrollPos = window.scrollY + offset + 1
            let current = ""
            for (const id of ids) {
                const el = document.getElementById(id)
                if (el && el.offsetTop <= scrollPos) current = id
            }
            setActiveSection(current)
        }

        handleScroll()
        window.addEventListener("scroll", handleScroll, { passive: true })
        window.addEventListener("resize", handleScroll)
        return () => {
            window.removeEventListener("scroll", handleScroll)
            window.removeEventListener("resize", handleScroll)
        }
    }, [sectionKey, offset])

    const scrollToSection = useCallback(
        (id: string) => {
            const el = document.getElementById(id)
            if (!el) return
            const top = el.getBoundingClientRect().top + window.scrollY - offset
            window.scrollTo({ top, behavior: "smooth" })
            window.history.replaceState(null, "", `#${id}`)
        },
        [offset]
    )

    const toggleMenu = () => {
        setMenuVisible(v => !v)
    }

    return {
        menuVisible,
        activeSection,
        refs: {
            desktopModalRef,
            mobileModalRef,
            hamburgerRef,
        },
        actions: {
            toggleMenu,
            scrollToSection,
        },
    }
}
