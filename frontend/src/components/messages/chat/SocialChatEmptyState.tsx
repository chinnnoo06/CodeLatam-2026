"use client"

import { ChatBubbleLeftRightIcon } from "@heroicons/react/24/outline"

export const SocialChatEmptyState = () => {

    return (
        <div className="flex flex-col items-center justify-center gap-5 h-full text-center">
            <div className="flex items-center justify-center p-5 rounded-full bg-[#262626]/5">
                <ChatBubbleLeftRightIcon className="w-8 h-8 text-[#262626]/75" />
            </div>

            <p className="text-[#262626]/75 text-xs lg:text-sm">
                Selecciona una conversación
            </p>
        </div>
    )
}
