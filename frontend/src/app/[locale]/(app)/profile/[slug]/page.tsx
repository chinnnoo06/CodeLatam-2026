import { CandidateProfileContent } from "@/components/profile/candidate/CandidateProfileContent";
import { CandidateProfileHeader } from "@/components/profile/candidate/CandidateProfileHeader";
import { notFound, redirect } from "next/navigation";
import { CompanyProfileHeader } from "@/components/profile/company/CompanyProfileHeader";
import { CompanyProfileContent } from "@/components/profile/company/CompanyProfileContent";
import { verifySession } from "@/services/server/auth/dal";
import { ProfileResponse } from "@/schemas/profile/profile.response.schema";
import { getProfileInfoService } from "@/services/server/user.service";

type UserProfilePageProps = {
  params: Promise<{ slug: string }>
}

export default async function UserProfilePage({ params }: UserProfilePageProps) {
  const session = await verifySession()
  const { slug } = await params;

  if (session.role === "admin") redirect("/admin")

  const parts = slug.split("--");

  if (parts.length !== 2) {
    notFound();
  }

  const usernameFromUrl = parts[0];
  const publicId = parts[1];

  let profileInfo: ProfileResponse;

  try {
    profileInfo = await getProfileInfoService(publicId!);
  } catch (error) {
    notFound()
  }

  const realUsername =
    profileInfo.type === "candidate"
      ? profileInfo.candidate.user.userName
      : profileInfo.company.user.userName;

  if (usernameFromUrl !== realUsername) {
    redirect(`/profile/${realUsername}--${publicId}`);
  }

  if (profileInfo.type === session.role &&
    (
      (profileInfo.type === "candidate" && profileInfo.candidate.user.id === session.profile.user.id) ||
      (profileInfo.type === "company" && profileInfo.company.user.id === session.profile.user.id)
    )
  ) {
    redirect('/my-profile')
  }

  return (
    <div className="my-5 px-5">
      {profileInfo.type === "candidate" && (
        <CandidateProfileContent
          profile={profileInfo.candidate}
          isOwner={false}
          workExperiences={profileInfo.workExperiences}
          technologiesSkills={profileInfo.technologiesSkills}
          header={
            <CandidateProfileHeader
              profile={profileInfo.candidate}
              isOwner={false}
              stats={profileInfo.stats}
              followStatus={profileInfo.followStatus}
            />
          }
        />
      )}

      {profileInfo.type === "company" && (
        <CompanyProfileContent
          profile={profileInfo.company}
          isOwner={false}
          header={
            <CompanyProfileHeader
              profile={profileInfo.company}
              isOwner={false}
              stats={profileInfo.stats}
              followStatus={profileInfo.followStatus}
            />
          }
        />
      )}
    </div>
  )
}