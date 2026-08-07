import { CheckIcon } from "@heroicons/react/24/solid"

type RegisterStepsProps = {
    currentStep: number
    steps: string[]
}

export const RegisterSteps = ({ currentStep, steps }: RegisterStepsProps) => {
    return (
        <div className="mb-5">
            <div className="flex items-center">
                {steps.map((step, index) => {
                    const stepNumber = index + 1
                    const isDone = stepNumber < currentStep
                    const isCurrent = stepNumber === currentStep

                    return (
                        <div key={step} className="flex flex-1 items-center last:flex-none">
                            <div className="flex flex-col items-center gap-2">
                                <span
                                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-xs font-semibold transition-all duration-300
                                        ${isDone ? "border-[#F2A922] bg-[#F2A922] text-[#262626]" : ""}
                                        ${isCurrent ? "border-[#262626] bg-[#262626] text-white" : ""}
                                        ${!isDone && !isCurrent ? "border-[#262626]/25 bg-white text-[#262626]/40" : ""}`}
                                >
                                    {isDone ? <CheckIcon className="h-4 w-4" /> : stepNumber}
                                </span>

                                <span className={`hidden text-xs font-medium sm:block ${isCurrent ? "text-[#262626]" : "text-[#262626]/50"}`}>
                                    {step}
                                </span>
                            </div>

                            {stepNumber < steps.length && (
                                <span className="mx-2 -mt-6 h-px flex-1 bg-[#262626]/15">
                                    <span className={`block h-px bg-[#F2A922] transition-all duration-500 ${isDone ? "w-full" : "w-0"}`} />
                                </span>
                            )}
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
