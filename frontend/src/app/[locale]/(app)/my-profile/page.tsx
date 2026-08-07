import { CandidateProfileContent } from "@/components/profile/candidate/CandidateProfileContent"
import { CandidateProfileHeader } from "@/components/profile/candidate/CandidateProfileHeader"
import { CompanyProfileContent } from "@/components/profile/company/CompanyProfileContent"
import { CompanyProfileHeader } from "@/components/profile/company/CompanyProfileHeader"
import { verifySession } from "@/services/server/auth/dal"
import { getProfileInfoService } from "@/services/server/user.service"
import { redirect } from "next/navigation"

export default async function MyProfilePage() {
  const session = await verifySession()
  
  const profileInfo = await getProfileInfoService(
    session.profile.user.publicId
  )

  if (profileInfo.type !== session.role) {
    redirect("/")
  }

  return (
    <div className="my-5 px-5 ">
      {profileInfo.type === "candidate" && (
        <CandidateProfileContent
          profile={profileInfo.candidate}
          isOwner={true}
          workExperiences={profileInfo.workExperiences}
          technologiesSkills={profileInfo.technologiesSkills}
          header={
            <CandidateProfileHeader
              profile={profileInfo.candidate}
              isOwner={true}
              stats={profileInfo.stats}
              followStatus={profileInfo.followStatus}
            />
          }
        />
      )}

      {profileInfo.type === "company" && (
        <CompanyProfileContent
          profile={profileInfo.company}
          isOwner={true}
          header={
            <CompanyProfileHeader
              profile={profileInfo.company}
              isOwner={true}
              stats={profileInfo.stats}
              followStatus={profileInfo.followStatus}
            />
          }
        />
      )}
    </div>
  )
}
