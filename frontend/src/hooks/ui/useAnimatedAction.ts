import { useEffect, useState } from "react"

type UseAnimatedActionProps = {
    action: () => Promise<void> | void
    duration?: number
}

export const useAnimatedAction = ({ action, duration = 300 }: UseAnimatedActionProps) => {
    const [animate, setAnimate] = useState(false)

    const handleAnimatedAction = async () => {
        setAnimate(true)

        await action()
    }

    useEffect(() => {
        if (!animate) return

        const timer = setTimeout(() => {
            setAnimate(false)
        }, duration)

        return () => clearTimeout(timer)
    }, [animate, duration])

    return {
        animate,
        handleAnimatedAction
    }
}