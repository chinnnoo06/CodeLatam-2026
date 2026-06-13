import { SessionCandidate } from '@/schemas/auth/session.type'
import { getCatalogCandidateFormService } from '@/services/server/catalog.service'
import { CandidateUpdatePersonalInfoForm } from './CandidateUpdatePersonalInfoForm'
import { UpdateProfilePhoto } from '../../user/profilePhoto/UpdateProfilePhoto'
import { UpdateCv } from '../cv/UpdateCv'
import { UpdatePasswordForm } from '../../user/UpdatePasswordForm'
import { UpdateEmailHandle } from '../../user/email/UpdateEmailHandle'
import { UpdateUserNameForm } from '../../user/UpdateUserNameForm'

type CandidateEditProfileProps = {
    session: SessionCandidate
}

export const CandidateEditProfile = async ({ session }: CandidateEditProfileProps) => {
    const catalogs = await getCatalogCandidateFormService()

    return (
        <div className='flex flex-col '>

            <div className='flex flex-col lg:flex-row gap-4 '>
                <div className="flex flex-col h-full rounded-lg p-4 border border-[#262626]/25 hover:border-[#262626]/30 lg:w-3/5">
                    <CandidateUpdatePersonalInfoForm profile={session.profile} catalogs={catalogs} />
                </div>

                <div className="flex flex-col gap-4 h-full lg:w-2/5">

                    <div className="flex flex-col h-full rounded-lg p-4 border border-[#262626]/25 hover:border-[#262626]/30">
                        <UpdateProfilePhoto session={session} />
                    </div>

                    <div className="flex flex-col h-full rounded-lg p-4 border border-[#262626]/25 hover:border-[#262626]/30">
                        <UpdateCv cv={session.profile.cv} />
                    </div>

                    <div className="flex flex-col h-full rounded-lg p-4 border border-[#262626]/25 hover:border-[#262626]/30">
                        <UpdatePasswordForm />
                    </div>

                    <div className="flex flex-col h-full rounded-lg p-4 border border-[#262626]/25 hover:border-[#262626]/30">
                        <UpdateEmailHandle email={session.profile.user.email} />
                    </div>

                    <div className="flex flex-col h-full rounded-lg p-4 border border-[#262626]/25 hover:border-[#262626]/30">
                        <UpdateUserNameForm userName={session.profile.user.userName} />
                    </div>
                </div>
            </div>

        </div>
    )
}
