"use client"

import { SearchUsersBar } from "@/components/ui/SearchUsersBar"
import { SocialChatPreview } from "@/schemas/social/socialChat/socialChat.schema"
import { usePathname } from "@/lib/I18n/navigation"
import { useGetSocialChatsList } from "@/hooks/social/socialChat/useGetSocialChatsList"
import { Spinner } from "../../ui/Spinner"
import { SocialChatListItem } from "./SocialChatListItem"
import { useSearch } from "@/hooks/ui/useSearch.ts"

type SocialChatListProps = {
  socialChatListFirstLoad?: SocialChatPreview[]
  onSelectChat?: (chat: SocialChatPreview) => void
}

export const SocialChatsList = ({ socialChatListFirstLoad, onSelectChat }: SocialChatListProps) => {
  const { searchTerm, setSearchTerm, debouncedSearch } = useSearch()

  const { socialChatsList, isLoading } = useGetSocialChatsList({
    initialData: socialChatListFirstLoad,
    searchTerm: debouncedSearch,
  })

  const pathname = usePathname()

  const activePublicId = pathname.startsWith("/messages/")
    ? pathname.split("/")[2]
    : undefined

  const isWidget = onSelectChat ? true : false

  return (
    <div className="flex flex-col h-full">
      {!isWidget && (
        <h2 className="font-bold leading-tight relative inline-block px-5 py-5 text-[#262626] text-xl lg:text-2xl">
          Mis Mensajes
        </h2>
      )}

      <div className={`shrink-0 border-b border-[#262626]/25 ${isWidget ? 'px-2.5 py-5' : 'px-5 pb-5'}`}>
        <SearchUsersBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      </div>

      <div className="flex flex-col overflow-y-auto min-h-0 h-full">
        {isLoading ? (
          <div className='flex flex-col justify-center w-full h-full'>
            <Spinner dotSize="w-2.5 h-2.5 lg:w-3 lg:h-3" />
          </div>
        ) : socialChatsList.length === 0 ? (
          <div className="flex flex-col justify-center items-center h-full text-xs lg:text-sm text-[#262626]/75">
            Aún no tienes conversaciones
          </div>
        ) : (
          socialChatsList.map(chat => (
            <SocialChatListItem
              key={chat.id}
              chat={chat}
              isActive={activePublicId === chat.otherUser.publicId}
              onSelect={onSelectChat}
              isWidget={isWidget}
            />
          ))
        )}
      </div>
    </div>
  )
}