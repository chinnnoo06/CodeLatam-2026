import { UpdateRfcForm } from "@/components/settings/company/rfc/UpdateRfcForm"
import { verifySession } from "@/services/server/auth/dal"
import { redirect } from "next/navigation"

export default async function UnverifiedRfcCompanyPage() {
    const session = await verifySession("company")

    if (session.profile.user.role !== "company" || session.profile.rfcStatus === "verified") {
        redirect("/")
    }

    return (
        <div className="flex justify-center items-center max-w-4xl mx-auto">
            <div className='flex flex-col w-full'>

                {session.profile.rfcStatus === "pending" ? (
                    <>
                        <div className="flex flex-col gap-2 text-center mb-5">
                            <h2 className="text-[#262626] font-bold leading-tight text-[2rem] lg:text-[2.5rem] relative inline-block">
                                ¡Espera! Tu cuenta está en proceso de verificación
                            </h2>

                            <p className="text-sm lg:text-base text-[#262626]/75">
                                Muy pronto podrás acceder a todas las funciones de tu cuenta.
                            </p>
                        </div>

                        <div className="space-y-5 text-[#262626]/75 text-center text-base lg:text-lg">
                            <p className="leading-relaxed">
                                En este momento, nuestro equipo está verificando la validez del RFC proporcionado durante el proceso de registro.
                            </p>
                            <p className="leading-relaxed">
                                Este proceso suele tomar entre 24 y 48 horas hábiles.
                            </p>
                        </div>

                        <div className="my-8 border-t border-[#262626]/25" />

                        <div className="flex items-center justify-center text-center gap-3 bg-gray-50 rounded-xl p-5">
                            <div className="text-[#262626]/75 text-sm lg:text-base">
                                <p className="font-medium text-[#262626] mb-1">
                                    Recibirás una notificación
                                </p>
                                <p className="leading-relaxed">
                                    Cuando termine el proceso, te llegará un correo electrónico informándote.
                                    ¡Gracias por tu comprensión! :)
                                </p>
                            </div>
                        </div>
                    </>
                ) : (
                    <>
                        <div className="flex flex-col gap-2 text-center mb-5">
                            <h2 className="text-[#262626] font-bold leading-tight text-[2rem] lg:text-[2.5rem] relative inline-block">
                                RFC y CSF Invalidos
                            </h2>

                            <p className="text-sm lg:text-base text-[#262626]/75">
                                Revisa tus datos fiscales y vuelve a enviarlos para poder continuar.
                            </p>
                        </div>

                        <div className="space-y-5 text-[#262626]/75 text-center text-base lg:text-lg">
                            <p className="leading-relaxed">
                                Lamentablemente, el RFC que proporcionaste ha sido rechazado, ya que no está registrado oficialmente.
                            </p>
                            <p className="leading-relaxed">
                                Es necesario que vuelvas a ingrear un RFC y Constancia de Sutuación Fiscal (CSF) validos para poder ingresar.
                            </p>
                            <p className="leading-relaxed">
                                Para más detalles y preguntas, contactactos: soporte@codemx.com.mx
                            </p>
                        </div>

                        <UpdateRfcForm />
                    </>
                )}

            </div>

        </div>
    )
}
