import { AuthHeader } from "@/components/ui/AuthHeader";
import { Footer } from "@/components/ui/Footer";
import ToastNotification from "@/components/ui/ToastNotificaction";

export default async function AuthLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {

    return (
        <>
            <AuthHeader/>
            <section className='max-w-6xl mx-auto my-10 px-4 min-h-[80vh]'>
                {children}
            </section>
            <Footer/>

            <ToastNotification />
        </>
    );
}