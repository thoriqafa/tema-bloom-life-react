// Variants bersama — easing refined yang sama di seluruh aplikasi.
export const EASE = [0.22, 0.9, 0.28, 1]

export const pageVariants = {
  initial: { opacity: 0, y: 18, scale: 0.995 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: EASE } },
  exit: { opacity: 0, y: -12, scale: 0.998, transition: { duration: 0.32, ease: EASE } },
}

export const stagger = {
  animate: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
}

export const cardIn = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
}

export const hoverLift = { y: -4, transition: { duration: 0.25, ease: EASE } }
export const tapPress = { scale: 0.96 }
