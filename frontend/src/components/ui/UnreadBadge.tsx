type UnreadBadgeProps = {
    count: number
    size?: "mobile" | "desktop"
    className?: string
}

const sizeClassNames = {
    mobile: "min-w-3.5 h-3.5 text-[8px]",
    desktop: "min-w-4.5 h-4.5 text-[10px]"
} as const

export const UnreadBadge = ({ count, size = "desktop", className = "" }: UnreadBadgeProps) => {
    if (count <= 0) return null

    return (
        <span
            className={`inline-flex items-center justify-center px-1 rounded-full bg-[#F2A922] text-[#262626] font-medium leading-none ${sizeClassNames[size]} ${className}`}
        >
            {count > 9 ? '9+' : count}
        </span>
    )
}
