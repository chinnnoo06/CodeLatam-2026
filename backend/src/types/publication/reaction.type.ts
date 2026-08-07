export type PublicationReactionQuery = {
    id: number;
    publicationId: number;
    user: {
        id: number;
        publicId: string;
        userName: string;
        profilePhoto: string;
        role: "candidate" | "company";
        name: string;
    };
};