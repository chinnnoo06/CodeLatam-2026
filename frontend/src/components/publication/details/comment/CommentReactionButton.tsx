"use client"

import { useCommentInteraction } from "@/hooks/publication/comments/useCommentInteraction"
import { HeartIcon } from "@heroicons/react/24/outline"
import { useEffect } from "react"
import { toast } from "react-toastify"

type CommentReactionButtonProps = {
    publicationPublicId: string,
    commentId: number
}

export const CommentReactionButton = ({ publicationPublicId, commentId }: CommentReactionButtonProps) => {
    const { isLiked, reactionsCount, loading, handleClick, error } = useCommentInteraction({ publicationPublicId, commentId })

    useEffect(() => {
        if (error) toast.error(error)
    }, [error])

    return (
        <div className="flex items-center gap-1">
            <button className="cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed" onClick={handleClick} disabled={loading}>
                <HeartIcon
                    className={`w-3 h-3 lg:w-3.5 lg:h-3.5 transition-all duration-300 hover:scale-105 ${isLiked ? "fill-red-500 text-red-500" : ""
                        }`}
                />
            </button>
            <span className="text-[10px] lg:text-xs font-medium text-[#262626]/75">{reactionsCount}</span>
        </div>
    )
}
