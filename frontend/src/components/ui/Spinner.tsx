type SpinnerProps = {
  dotSize?: string
  dark?: boolean
}

export const Spinner = ({ dotSize = "w-3 h-3 lg:w-3.5 lg:h-3.5", dark = false }: SpinnerProps) => {
  const dotColor = dark ? "bg-white" : "bg-[#262626]"

  return (
    <div className='h-full flex items-center justify-center'>
      <div className="flex gap-2">
        <div className={`${dotSize} ${dotColor} rounded-full animate-bounce`} />
        <div className={`${dotSize} ${dotColor} rounded-full animate-bounce [animation-delay:.1s]`} />
        <div className={`${dotSize} ${dotColor} rounded-full animate-bounce [animation-delay:.3s]`} />
      </div>
    </div>
  )
}