import { ApplicationStatus } from '@/schemas/enums/status.schema'
import { applicationStatusLabels, applicationStatusStyles, applicationStatusDots } from '@/utils/applicationStatus'

export const ApplicationSpan = ({ applicationStatus }: { applicationStatus: ApplicationStatus }) => {
  return (
    <span className={`inline-flex justify-center items-center gap-2 font-medium px-4 py-1.5 rounded-md text-xs lg:text-sm border whitespace-nowrap transition-all ${applicationStatusStyles[applicationStatus]}`}>
      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${applicationStatusDots[applicationStatus]}`} />
      
      {applicationStatusLabels[applicationStatus]}
    </span>
  )
}