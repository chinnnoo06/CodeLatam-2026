import { verifySession } from "@/services/server/auth/dal"

export default async function JobsLayout({ children }: { children: React.ReactNode }) {
    await verifySession("candidate")
    return children
}