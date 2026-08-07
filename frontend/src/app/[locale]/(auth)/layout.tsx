import { AuthHeader } from "@/components/ui/headers/AuthHeader";
import { AuthAside } from "@/components/auth/AuthAside";
import { Footer } from "@/components/ui/Footer";
import ToastNotification from "@/components/ui/ToastNotificaction";

export default async function AuthLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {

    return (
        <>
            <div className="min-h-svh lg:grid lg:grid-cols-2">
                <AuthAside />

                <div className="flex min-h-svh flex-col">
                    <div className="lg:hidden">
                        <AuthHeader />
                    </div>

                    <section className="mx-auto flex w-full max-w-2xl flex-1 items-center px-5 my-5">
                        {children}
                    </section>

                    <Footer isAuth={false} />
                </div>
            </div>

            <ToastNotification />
        </>
    );
}
