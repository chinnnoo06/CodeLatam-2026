export const formatSecondsDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
};

export const formatDate = (date: string) => {
    if (!date) return ""
    return date.split("T")[0] ?? ""
}

export const formatDateText = (date: string) => {
    if (!date) return ""

    const parsedDate = new Date(date)

    return parsedDate.toLocaleDateString("es-MX", {
        day: "numeric",
        month: "long",
        year: "numeric"
    })
}

export const getString = (value: FormDataEntryValue | null) =>
    typeof value === "string" ? value : ""

export const formatTimeAgo = (date: string) => {
    if (!date) return ""

    const now = new Date()
    const past = new Date(date)

    const seconds = Math.floor((now.getTime() - past.getTime()) / 1000)

    if (seconds < 60) return `hace ${seconds} s`

    const minutes = Math.floor(seconds / 60)
    if (minutes < 60) return `hace ${minutes} min`

    const hours = Math.floor(minutes / 60)
    if (hours < 24) return `hace ${hours} h`

    const days = Math.floor(hours / 24)
    if (days < 7) return `hace ${days} d`

    const weeks = Math.floor(days / 7)
    if (weeks < 4) return `hace ${weeks} sem`

    const months = Math.floor(days / 30)
    if (months < 12) return `hace ${months} mes${months > 1 ? "es" : ""}`

    const years = Math.floor(days / 365)
    return `hace ${years} año${years > 1 ? "s" : ""}`
}

export const getDaysUntilClose = (limitDate: string) => {
    const today = new Date()
    const end = new Date(limitDate)

    // quitar horas para evitar bugs por timezone/hora
    today.setHours(0, 0, 0, 0)
    end.setHours(0, 0, 0, 0)

    const diffTime = end.getTime() - today.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))

    if (diffDays < 0) return 'Cerrada'
    if (diffDays === 0) return 'Cierra hoy'
    if (diffDays === 1) return 'Cierra en 1 día'

    return `Cierra en ${diffDays} días`
}

export const formatTimeHHMM  = (createdAt: string) =>
  new Date(createdAt).toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit', hour12: false })

export const formatDayLabel = (createdAt: string) => {
  const date = new Date(createdAt)
  const today = new Date()
  const yesterday = new Date(today)
  yesterday.setDate(today.getDate() - 1)

  if (date.toDateString() === today.toDateString()) return 'Hoy'
  if (date.toDateString() === yesterday.toDateString()) return 'Ayer'
  return date.toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' })
}

export const isSameDay = (a: string, b: string) => new Date(a).toDateString() === new Date(b).toDateString()

// WhatsApp-style timestamp for chat list rows:
//  - today        -> "10:30"
//  - yesterday    -> "Ayer"
//  - this week    -> weekday ("lun", "mar"...)
//  - older        -> "23/06/2026"
export const formatChatTimestamp = (date: string) => {
  if (!date) return ""

  const parsed = new Date(date)
  const now = new Date()

  if (isSameDay(date, now.toISOString())) {
    return formatTimeHHMM(date)
  }

  const yesterday = new Date(now)
  yesterday.setDate(now.getDate() - 1)
  if (parsed.toDateString() === yesterday.toDateString()) return "Ayer"

  const days = Math.floor((now.getTime() - parsed.getTime()) / (1000 * 60 * 60 * 24))
  if (days < 7) return parsed.toLocaleDateString("es-MX", { weekday: "short" })

  return parsed.toLocaleDateString("es-MX", { day: "2-digit", month: "2-digit", year: "numeric" })
}

export const slugify = (text: string) => {
    return text
        .toLowerCase()
        .trim()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^\w\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-");
};

export const generateProfileSlug = (userName: string, publicId: string) => {
    return `${userName}--${publicId}`;
};

export const generateVacancySlug = (title: string, publicId: string) => {
    return `${slugify(title)}--${publicId}`;
};