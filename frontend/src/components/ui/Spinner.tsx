type SpinnerProps = {
  dotSize?: string
}

export const Spinner = ({ dotSize = "w-3 h-3 lg:w-3.5 lg:h-3.5" }: SpinnerProps) => {
  return (
    <div className='h-full flex items-center justify-center'>
      <div className="flex gap-2">
        <div className={`${dotSize} bg-[#262626] rounded-full animate-bounce`} />
        <div className={`${dotSize} bg-[#262626] rounded-full animate-bounce [animation-delay:.1s]`} />
        <div className={`${dotSize} bg-[#262626] rounded-full animate-bounce [animation-delay:.3s]`} />
      </div>
    </div>
  )
}