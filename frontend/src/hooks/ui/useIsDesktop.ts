import { useSyncExternalStore } from "react"

const QUERY = "(min-width: 1024px)"

function subscribe(callback: () => void) {
  const media = window.matchMedia(QUERY)
  media.addEventListener("change", callback)
  return () => media.removeEventListener("change", callback)
}

function getSnapshot() {
  return window.matchMedia(QUERY).matches
}

// El servidor no conoce el viewport. Devolvemos un valor fijo (mobile-first)
// para que el render del servidor y el primer render del cliente coincidan.
// Tras la hidratación, getSnapshot corrige al valor real sin warning.
function getServerSnapshot() {
  return false
}

export function useIsDesktop() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}