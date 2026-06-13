"use client"

import { CheckBadgeIcon } from '@heroicons/react/24/outline'
import { formatTimeAgo } from '@/utils/format'
import { useState } from 'react'
import { Link } from '@/lib/I18n/navigation'
import { Publication } from '@/schemas/publication/publication.schema'

type PublicationContentProps = {
    publication: {
        isAuthor: Publication['isAuthor']
        user: Publication['user'],
        content: Publication['content']
        createdAt: Publication['createdAt']
    }

}

export const PublicationContent = ({ publication }: PublicationContentProps) => {
    const [expanded, setExpanded] = useState(false)

    const isLong = publication.content.length > 100

    const displayedText = expanded || !isLong ? publication.content : publication.content.slice(0, 100) + "..."

    return (

        <div className="flex flex-col gap-2 ">
            <div className="text-xs lg:text-sm text-[#262626]/75 leading-snug">
                <Link
                    href={`/${publication.isAuthor ? 'my-profile' : `profile/${publication.user.publicId}`}`}
                    className="inline-flex items-center gap-1 font-medium mr-1 hover:underline decoration-2 underline-offset-2"
                >
                    <span className="truncate max-w-30">
                        {publication.user.userName}
                    </span>

                    {publication.user.role === "candidate" && (
                        <CheckBadgeIcon className="w-3.5 h-3.5 text-[#F2A922] shrink-0" />
                    )}
                </Link>

                <div className="inline">
                    {displayedText
                        .split("\n\n")
                        .map((paragraph, index) => (
                            <p key={index} className="mb-2 last:mb-0 inline-block w-full">
                                {paragraph}
                            </p>
                        ))}
                </div>

                {isLong && (
                    <button
                        onClick={() => setExpanded(!expanded)}
                        className="ml-1 font-medium hover:underline decoration-2 underline-offset-2 cursor-pointer"
                    >
                        {expanded ? "Ver menos" : "Ver más"}
                    </button>
                )}
            </div>

            <span className="text-xs lg:text-sm text-[#262626]/75 font-medium">{formatTimeAgo(publication.createdAt)}</span>
        </div>
    )
}
