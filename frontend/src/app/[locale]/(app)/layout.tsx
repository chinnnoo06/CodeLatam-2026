import { CandidateHeader } from "@/components/ui/headers/logged/CandidateHeader";
import { CompanyHeader } from "@/components/ui/headers/logged/CompanyHeader";
import { Footer } from "@/components/ui/Footer";
import ToastNotification from "@/components/ui/ToastNotificaction";
import { verifySession } from "@/services/server/auth/dal";
import { AuthHydrator } from "@/stores/AuthHydrator";
import { redirect } from "next/navigation";
import { MessagesWidget } from "@/components/messages/MessagesWidget";
import { getUnreadSocialChatsCountService } from "@/services/server/social/socialChat.service";
import { UserSearchModalRoot } from "@/components/userSearch/UserSearchModalRoot";
import { getUnreadNotificationsCountService } from "@/services/server/social/notification.service";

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

    const unreadChatsCount = await getUnreadSocialChatsCountService()
    const unreadNotificationsCount = await getUnreadNotificationsCountService()

    return (
        <>
            <AuthHydrator id={session.profile.user.id} publicId={session.profile.user.publicId} role={session.role} />

            {session.role === "candidate" && <CandidateHeader initialUnreadChatsCount={unreadChatsCount} initialUnreadNotificationsCount={unreadNotificationsCount} profilePhoto={session.profile.user.profilePhoto} role={session.role}/>}
            {session.role === "company" && <CompanyHeader initialUnreadChatsCount={unreadChatsCount} initialUnreadNotificationsCount={unreadNotificationsCount} profilePhoto={session.profile.user.profilePhoto} role={session.role}/>}

            <section className='max-w-5xl mx-auto min-h-[80vh]'>
                {children}
            </section>

            <Footer isAuth={true}/>

            <ToastNotification />

            {modal}

            <UserSearchModalRoot />

            <MessagesWidget initialUnreadCount={unreadChatsCount} profilePhoto={session.profile.user.profilePhoto} role={session.role}/>
        </>
    );
}