"use client"

import { useEffect, useMemo, useState, ReactNode, useRef } from "react"
import { useSearchParams } from "next/navigation"
import { Link, usePathname, useRouter } from "@/lib/I18n/navigation"
import { useLocale } from "next-intl"
import { surface } from "@/utils/styles/surface"

type ContentTab = {
  key: string
  label: string
  content?: ReactNode
  icon?: ReactNode
  href?: string
}

type ContentTabsProps = {
  tabs: ContentTab[]
  defaultTab: string
  queryKey: string
  navigateMode?: "client" | "server"
  // Contenido que va pegado encima de la barra, dentro de la misma superficie
  // blanca (ej: la cabecera del perfil). Sin él la barra va suelta.
  header?: ReactNode
}

export const ContentTabs = ({ tabs, defaultTab, queryKey, navigateMode = "server", header }: ContentTabsProps) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const previousPathname = useRef(pathname)
  const locale = useLocale()

  const [activeTab, setActiveTab] = useState<string | null>(null)

  const validTabKeys = useMemo(() => tabs.map(t => t.key), [tabs])

  const urlTab = searchParams.get(queryKey)

  useEffect(() => {
    const pathnameChanged = previousPathname.current !== pathname

    previousPathname.current = pathname

    // primera carga
    if (activeTab === null) {
      if (!urlTab || !validTabKeys.includes(urlTab)) {
        setActiveTab(defaultTab)
        return
      }

      setActiveTab(urlTab)
      return
    }

    // si desaparece el param:
    // - si seguimos en el mismo pathname => volver al default
    // - si cambió pathname => probablemente modal/intercept route
    if (!urlTab) {
      if (!pathnameChanged) {
        setActiveTab(defaultTab)
      }

      return
    }

    if (validTabKeys.includes(urlTab) && urlTab !== activeTab) {
      setActiveTab(urlTab)
    }

  }, [urlTab, pathname, validTabKeys, defaultTab, activeTab])

  const handleTabChange = (tab: ContentTab) => {
    setActiveTab(tab.key)

    if (tab.href) {
      router.push(tab.href, { scroll: false })
      return
    }

    const params = new URLSearchParams(searchParams.toString())

    if (tab.key === defaultTab) {
      params.delete(queryKey)
    } else {
      params.set(queryKey, tab.key)
    }

    const query = params.toString()

    if (navigateMode === "client") {
      const localizedUrl = `/${locale}${pathname}${query ? `?${query}` : ""}`
      window.history.replaceState(null, "", localizedUrl)
      return
    }

    const url = `${pathname}${query ? `?${query}` : ""}`
    router.replace(url)
  }

  const activeContent = tabs.find(t => t.key === activeTab)?.content ?? null

  if (!activeTab) {
    return null
  }

  // bg-white obligatorio: al ser sticky, sin fondo el contenido se vería por
  // detrás al hacer scroll. El redondeo de abajo solo aplica cuando la barra
  // cierra la superficie que comparte con el header.
  const tabsBar = (
      <div className={`sticky top-20 z-20 bg-white border-t border-[#262626]/25 ${header ? 'rounded-b-lg' : ''}`}>
        <div className="flex justify-center">
          {tabs.map(tab => {
            const isActive = tab.key === activeTab

            const commonClassName = `group relative flex items-center gap-2 px-6 py-5 text-sm transition
              ${isActive
                ? "font-medium text-[#262626] border-b-2 border-[#262626]"
                : "text-[#262626]/60 hover:text-[#262626] transition-colors duration-300"
              }
            `

            if (tab.href) {
              return (
                <Link
                  key={tab.key}
                  href={tab.href}
                  scroll={false}
                  className={commonClassName}
                >
                  {tab.icon}

                  <span className="hidden lg:flex">
                    {tab.label}
                  </span>

                  <span className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-xl
                      bg-[#262626] px-3 py-2 text-xs text-white shadow-lg opacity-0 scale-95 transition-all duration-150
                      group-active:opacity-100 group-active:scale-100 lg:hidden">
                    <span className="absolute left-1/2 -top-1 h-2 w-2 -translate-x-1/2 rotate-45 bg-[#262626]" />

                    {tab.label}
                  </span>
                </Link>
              )
            }

            return (
              <button
                key={tab.key}
                onClick={() => handleTabChange(tab)}
                className={`${commonClassName} cursor-pointer`}
              >
                {tab.icon}

                <span className="hidden lg:flex">
                  {tab.label}
                </span>

                <span className="pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-xl
                      bg-[#262626] px-3 py-2 text-xs text-white shadow-lg opacity-0 scale-95 transition-all duration-150
                      group-active:opacity-100 group-active:scale-100 lg:hidden">

                  <span className="absolute left-1/2 -top-1 h-2 w-2 -translate-x-1/2 rotate-45 bg-[#262626]" />

                  {tab.label}
                </span>
              </button>
            )
          })}
        </div>
      </div>
  )

  return (
    <>
      {header ? (
        <div className={surface}>
          {header}
          {tabsBar}
        </div>
      ) : tabsBar}

      <div>
        {activeContent}
      </div>
    </>
  )
}