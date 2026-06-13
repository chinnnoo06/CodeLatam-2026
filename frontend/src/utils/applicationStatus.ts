import { ApplicationStatus } from "@/schemas/enums/status.schema"

export const applicationStatusStyles: Record<ApplicationStatus, string> = {
    applied: "bg-blue-100 text-blue-600",
    reviewing: "bg-amber-100 text-amber-600",
    accepted: "bg-green-100 text-green-600",
    rejected: "bg-red-100 text-red-600",
}

export const applicationStatusDots: Record<ApplicationStatus, string> = {
    applied: "bg-blue-600",
    reviewing: "bg-amber-600",
    accepted: "bg-green-600",
    rejected: "bg-red-600",
}

export const applicationStatusLabels: Record<ApplicationStatus, string> = {
    applied: "Postulación enviada",
    reviewing: "Postulación vista",
    accepted: "Postulación aceptada",
    rejected: "Postulación rechazada",
}

export const applicationStatusTabLabels: Record<ApplicationStatus, string> = {
    applied: "POSTULADO",
    reviewing: "EN REVISIÓN",
    accepted: "ACEPTADO",
    rejected: "RECHAZADO"
}