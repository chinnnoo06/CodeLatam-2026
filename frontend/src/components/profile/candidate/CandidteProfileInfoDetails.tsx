import { CandidateProfileProps } from './types/candidate.type'
import { CalendarIcon, MapPinIcon, AcademicCapIcon, ClockIcon, UserIcon, BriefcaseIcon, ClipboardDocumentListIcon, EnvelopeIcon, LockClosedIcon } from '@heroicons/react/24/outline'

export const CandidateProfileInfoDetails = ({ profile }: CandidateProfileProps) => {
  return (
    <div className="flex flex-col h-full w-full">
      <div className="flex items-center gap-2 mb-6 pb-2 border-b border-[#262626]/25">
        <div className="w-1 h-5 bg-[#262626]/75 rounded-full"></div>
        <h3 className="text-[#262626] font-semibold text-base lg:text-lg uppercase tracking-wider">
          Información adicional
        </h3>
      </div>

      <div className="flex gap-1  items-center mb-6 text-[10px] lg:text-xs font-semibold px-3 py-1.5 bg-[#262626]/5 text-[#262626]/75 rounded-lg border border-[#262626]/8 tracking-wide">
        <LockClosedIcon className="w-3 h-3 text-[#262626]/75 shrink-0" />
        <span className="text-[10px] lg:text-xs font-medium">
          Solo visible para ti y para empresas
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5 rounded-lg p-4 border border-[#262626]/25 hover:border-[#262626]/30">

        {profile.dateOfBirth && (
          <div className="group flex items-center gap-4 p-3 -m-3 rounded-lg hover:bg-[#262626]/5 transition-colors">
            <div className="flex shrink-0 items-center justify-center w-10 h-10 rounded-full bg-[#262626]/5 group-hover:bg-[#262626]/10 transition-colors">
              <CalendarIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
            </div>
            <div>
              <p className="text-[#262626]/75 text-xs lg:text-sm font-medium uppercase tracking-wider">Fecha de nacimiento</p>
              <p className="text-sm lg:text-base font-medium">
                {new Date(profile.dateOfBirth).toLocaleDateString('es-ES')}
              </p>
            </div>
          </div>
        )}

        {(profile.address || profile.state) && (
          <div className="group flex items-center gap-4 p-3 -m-3 rounded-lg hover:bg-[#262626]/5 transition-colors">
            <div className="flex shrink-0 items-center justify-center w-10 h-10 rounded-full bg-[#262626]/5 group-hover:bg-[#262626]/10 transition-colors">
              <MapPinIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
            </div>
            <div>
              <p className="text-[#262626]/75 text-xs lg:text-sm font-medium uppercase tracking-wider">Ubicación</p>
              <p className="text-sm lg:text-base font-medium">
                {profile.address && profile.address}
                {profile.address && profile.state?.name && ", "}
                {profile.state?.name}
              </p>
            </div>
          </div>
        )}

        {profile.sex && (
          <div className="group flex items-center gap-4 p-3 -m-3 rounded-lg hover:bg-[#262626]/5 transition-colors">
            <div className="flex shrink-0 items-center justify-center w-10 h-10 rounded-full bg-[#262626]/5 group-hover:bg-[#262626]/10 transition-colors">
              <UserIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
            </div>
            <div>
              <p className="text-[#262626]/75 text-xs lg:text-sm font-medium uppercase tracking-wider">Sexo</p>
              <p className="text-sm lg:text-base font-medium">{profile.sex.name}</p>
            </div>
          </div>
        )}

        {profile.workingMethod && (
          <div className="group flex items-center gap-4 p-3 -m-3 rounded-lg hover:bg-[#262626]/5 transition-colors">
            <div className="flex shrink-0 items-center justify-center w-10 h-10 rounded-full bg-[#262626]/5 group-hover:bg-[#262626]/10 transition-colors">
              <BriefcaseIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
            </div>
            <div>
              <p className="text-[#262626]/75 text-xs lg:text-sm font-medium uppercase tracking-wider">Modalidad de trabajo</p>
              <p className="text-sm lg:text-base font-medium">{profile.workingMethod.name}</p>
            </div>
          </div>
        )}

        {profile.workdayType && (
          <div className="group flex items-center gap-4 p-3 -m-3 rounded-lg hover:bg-[#262626]/5 transition-colors">
            <div className="flex shrink-0 items-center justify-center w-10 h-10 rounded-full bg-[#262626]/5 group-hover:bg-[#262626]/10 transition-colors">
              <ClockIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
            </div>
            <div>
              <p className="text-[#262626]/75 text-xs lg:text-sm font-medium uppercase tracking-wider">Tipo de jornada</p>
              <p className="text-sm lg:text-base font-medium">{profile.workdayType.name}</p>
            </div>
          </div>
        )}

        {profile.university && (
          <div className="group flex items-center gap-4 p-3 -m-3 rounded-lg hover:bg-[#262626]/5 transition-colors">
            <div className="flex shrink-0 items-center justify-center w-10 h-10 rounded-full bg-[#262626]/5 group-hover:bg-[#262626]/10 transition-colors">
              <AcademicCapIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
            </div>
            <div>
              <p className="text-[#262626]/75 text-xs lg:text-sm font-medium uppercase tracking-wider">Universidad</p>
              <p className="text-sm lg:text-base font-medium">{profile.university.name}</p>
            </div>
          </div>
        )}

        {profile.timeToCompleteStudies && (
          <div className="group flex items-center gap-4 p-3 -m-3 rounded-lg hover:bg-[#262626]/5 transition-colors">
            <div className="flex shrink-0 items-center justify-center w-10 h-10 rounded-full bg-[#262626]/5 group-hover:bg-[#262626]/10 transition-colors">
              <ClipboardDocumentListIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
            </div>
            <div>
              <p className="text-[#262626]/75 text-xs lg:text-sm font-medium uppercase tracking-wider">Tiempo para completar estudios</p>
              <p className="text-sm lg:text-base font-medium">{profile.timeToCompleteStudies}</p>
            </div>
          </div>
        )}

        {profile.user.email && (
          <div className="group flex items-center gap-4 p-3 -m-3 rounded-lg hover:bg-[#262626]/5 transition-colors">
            <div className="flex shrink-0 items-center justify-center w-10 h-10 rounded-full bg-[#262626]/5 group-hover:bg-[#262626]/10 transition-colors">
              <EnvelopeIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
            </div>
            <div>
              <p className="text-[#262626]/75 text-xs lg:text-sm font-medium uppercase tracking-wider">Correo de Contacto</p>
              <p className="text-sm lg:text-base font-medium">{profile.user.email}</p>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}