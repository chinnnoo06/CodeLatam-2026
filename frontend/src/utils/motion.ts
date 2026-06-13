import type { MotionProps } from "framer-motion"

export const slideInBottom: MotionProps = {
  initial: { opacity: 0, y: 80 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" },
}

export const slideInBottomInView: MotionProps = {
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, ease: "easeOut" },
}

export const slideInItem: MotionProps = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
}

export const slideInItemInView: MotionProps = { 
  initial: { opacity: 0, y: 40 }, 
  whileInView: { opacity: 1, y: 0 }, 
  viewport: { once: true, margin: "-100px" }, 
  transition: { duration: 0.6, ease: "easeOut" }, 
}

export const accordionMotion: MotionProps = {
  initial: { height: 0, opacity: 0 },
  animate: { height: "auto", opacity: 1 },
  exit: { height: 0, opacity: 0 },
  transition: {
    duration: 0.35,
    ease: "easeInOut"
  }
}
