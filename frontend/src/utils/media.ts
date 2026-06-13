import { UserRole } from "@/schemas/enums/role.schema";

export const getProfilePhotoUrl = (profilePhoto: string | null, role: UserRole) => {
    const isDefault = !profilePhoto || profilePhoto === "defaultProfile.webp";

    return isDefault
        ? `${process.env.NEXT_PUBLIC_API_URL}/uploads/defaultProfile.webp`
        : `${process.env.NEXT_PUBLIC_API_URL}/uploads/profiles/${role}/${profilePhoto}`;
};

export const getCvUrl = (cv: string) => {
    return `${process.env.NEXT_PUBLIC_API_URL}/uploads/profiles/candidate/cv/${cv}`;
};

export const getProofOfTaxStatusUrl = (proofOfTaxStatus: string) => {
    return `${process.env.NEXT_PUBLIC_API_URL}/uploads/profiles/company/tax/${proofOfTaxStatus}`;
};

export const getImagePublicationUrl = (image: string) => {
    return `${process.env.NEXT_PUBLIC_API_URL}/uploads/publications/${image}`;
};