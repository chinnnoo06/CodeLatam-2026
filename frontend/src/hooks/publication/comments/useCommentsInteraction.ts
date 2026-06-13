import { useState } from "react";
import { usePublicationInteractionStore } from "@/stores/publicationInteractionStore";
import { Publication } from "@/schemas/publication/publication.schema";

export const useCommentsInteraction = ({ publicationPublicId }: { publicationPublicId: Publication['publicId'] }) => {
    const [replyTo, setReplyTo] = useState<{
        parentId: number
        replyToId: number
        username: string
    } | null>(null)

    const commentsCount = usePublicationInteractionStore(store => store.publicationInteractions[publicationPublicId]?.commentsCount) ?? 0

    return {
        commentsCount,
        replyTo,
        setReplyTo
    }
}
