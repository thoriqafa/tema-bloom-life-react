import { motion } from 'framer-motion'

/** Button — variant: primary | secondary | ghost | danger; size: sm | md | lg. */
export function Button({ variant = 'primary', size = 'md', loading = false, disabled, children, className = '', ...props }) {
  return (
    <motion.button
      whileTap={disabled || loading ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.12 }}
      className={`b-btn b-btn--${variant}${size !== 'md' ? ` b-btn--${size}` : ''} ${className}`}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <span className="b-btn__spinner" aria-hidden="true" />}
      {children}
    </motion.button>
  )
}
