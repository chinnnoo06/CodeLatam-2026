import { CandidateHeader } from "@/components/ui/CandidateHeader";
import { CompanyHeader } from "@/components/ui/CompanyHeader";
import { Footer } from "@/components/ui/Footer";
import ToastNotification from "@/components/ui/ToastNotificaction";
import { verifySession } from "@/services/server/auth/dal";
import { AuthHydrator } from "@/stores/AuthHydrator";
import { redirect } from "next/navigation";

export default async function AppLayout({
    children,
    modal
}: Readonly<{
    children: React.ReactNode;
    modal: React.ReactNode;
}>) {

    const session = await verifySession()

    if (session.role === "admin") {
        redirect("/admin")
    }

    if (session.role === "company" && session.profile.rfcStatus !== "verified") {
        redirect("/unverified-rfc-company")
    }

    return (
        <>
            <AuthHydrator user={session.profile} role={session.role} />

            {session.role === "candidate" && <CandidateHeader />}
            {session.role === "company" && <CompanyHeader />}

            <section className='max-w-6xl mx-auto min-h-[80vh]'>
                {children}
            </section>

            <Footer/>

            <ToastNotification />

            {modal}
        </>
    );
}