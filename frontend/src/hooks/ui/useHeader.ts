import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export const useHeader = () => {
    const pathname = usePathname()

    const [menuVisible, setMenuVisible] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false)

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

    const toggleMenu = () => {
        setMenuVisible(v => !v)
    }

    return {
        menuVisible,
        refs: {
            desktopModalRef,
            mobileModalRef,
            hamburgerRef,
        },
        actions: {
            toggleMenu,
            setSearchOpen
        },
    }
}