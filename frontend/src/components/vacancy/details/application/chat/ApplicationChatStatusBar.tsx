import { useApplicationChat } from "@/hooks/vacancy/application/chat/useApplicationChat"
import { VacancyApplication } from "@/schemas/vacancy/application/application.schema"
import { ApplicationChatPreview } from "@/schemas/vacancy/application/chat/applicationChat.schema"
import { Vacancy } from "@/schemas/vacancy/vacancy.schema"
import { primaryButton } from "@/utils/styles/button"
import { useEffect } from "react"
import { toast } from "react-toastify"

type ApplicationChatStatusBarProps = {
    vacancyPublicId: Vacancy['publicId']
    applicationId: VacancyApplication['id'],
    chat: {
        id: ApplicationChatPreview['id']
        status: ApplicationChatPreview['status']
    }
}

export const ApplicationChatStatusBar = ({ vacancyPublicId, applicationId, chat }: ApplicationChatStatusBarProps) => {
    const { handleStatus } = useApplicationChat({ vacancyPublicId, applicationId, chatId: chat.id })

    useEffect(() => {
        if (handleStatus.error) toast.error(handleStatus.error)
    }, [handleStatus.error])

    return (
        <div className="flex items-center justify-between px-5 py-2 border-b border-[#262626]/25 bg-[#262626]/5">
            <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${chat.status === 'active' ? 'bg-green-500' : 'bg-red-400'}`} />
                <span className="text-[10px] lg:text-xs text-[#262626]/75">
                    {chat.status === 'active' ? 'Chat activo' : 'Chat inactivo'}
                </span>
            </div>
            <button
                onClick={() => handleStatus.handleChatStatus(chat.status)}
                className={`${primaryButton} text-[10px] lg:text-xs px-3! py-1!`}
            >
                {chat.status === 'active' ? 'Desactivar' : 'Activar'}
            </button>
        </div>
    )
}
