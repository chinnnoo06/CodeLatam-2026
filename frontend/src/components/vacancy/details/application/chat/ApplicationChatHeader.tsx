import { UserInfo } from "@/components/ui/UserInfo"
import { User } from "@/schemas/user/user.schema"
import { XMarkIcon } from "@heroicons/react/24/outline"

type ApplicationChatHeaderProps = {
  user: Omit<User, 'id'>
  onClose: () => void,
  onCloseModal?: () => void
}

export const ApplicationChatHeader = ({ user, onClose, onCloseModal }: ApplicationChatHeaderProps) => {
  return (
    <div className="flex items-center justify-between gap-5 px-5 py-5 border-b border-[#262626]/25 rounded-t-xl">
      <UserInfo user={user} isOwner={false} onCloseModal={onCloseModal} />

      <button
        onClick={onClose}
        className="hover:text-[#F2A922] transition-colors duration-300 cursor-pointer"
      >
        <XMarkIcon className="w-5 h-5 lg:w-6 lg:h-6" />
      </button>
    </div>
  )
}