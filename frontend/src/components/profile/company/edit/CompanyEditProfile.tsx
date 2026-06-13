import { getCatalogCompanyFormService } from '@/services/server/catalog.service'
import { SessionCompany } from '@/schemas/auth/session.type'
import { CompanyUpdateInfoForm } from './CompanyUpdateInfoForm'
import { UpdateProfilePhoto } from '../../user/profilePhoto/UpdateProfilePhoto'
import { UpdatePasswordForm } from '../../user/UpdatePasswordForm'
import { UpdateEmailHandle } from '../../user/email/UpdateEmailHandle'
import { UpdateUserNameForm } from '../../user/UpdateUserNameForm'
import { UpdateRfcHandler } from '../rfc/UpdateRfcHandler'

type CompanyEditProfileProps = {
    session: SessionCompany
}

export const CompanyEditProfile = async ({ session }: CompanyEditProfileProps) => {
    const catalogs = await getCatalogCompanyFormService()

    return (
        <div className='flex flex-col '>

            <div className='flex flex-col lg:flex-row gap-4 '>

                <div className="flex flex-col h-full rounded-lg p-4 border border-[#262626]/25 hover:border-[#262626]/30 lg:w-3/5">
                    <CompanyUpdateInfoForm profile={session.profile} catalogs={catalogs} />
                </div>

                <div className="flex flex-col gap-4 h-full lg:w-2/5">

                    <div className="flex flex-col h-full rounded-lg p-4 border border-[#262626]/25 hover:border-[#262626]/30">
                        <UpdateProfilePhoto session={session} />
                    </div>

                    <div className="flex flex-col h-full rounded-lg p-4 border border-[#262626]/25 hover:border-[#262626]/30 ">
                        <UpdatePasswordForm />
                    </div>

                    <div className="flex flex-col h-full rounded-lg p-4 border border-[#262626]/25 hover:border-[#262626]/30 ">
                        <UpdateEmailHandle email={session.profile.user.email} />
                    </div>

                    <div className="flex flex-col h-full rounded-lg p-4 border border-[#262626]/25 hover:border-[#262626]/30">
                        <UpdateUserNameForm userName={session.profile.user.userName} />
                    </div>

                    <div className="flex flex-col h-full rounded-lg p-4 border border-[#262626]/25 hover:border-[#262626]/30 ">
                        <UpdateRfcHandler profile={session.profile} />
                    </div>

                </div>
            </div>

        </div>
    )
}
