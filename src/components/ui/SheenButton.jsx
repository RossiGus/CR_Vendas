import { motion } from 'framer-motion'

// Botão com efeito de reflexo (sheen). `variant` = 'accent' | 'steel'.
export default function SheenButton({
  as = 'a',
  variant = 'accent',
  className = '',
  children,
  ...props
}) {
  const Tag = motion[as] || motion.a
  const base =
    'sheen group inline-flex items-center justify-center gap-3 rounded-none px-7 py-4 font-display font-semibold uppercase tracking-wide text-sm transition-colors duration-200'
  const styles =
    variant === 'accent'
      ? 'bg-accent text-graphite-950 hover:bg-accent-soft'
      : 'bg-graphite-800 text-steel border border-white/10 hover:border-accent/60 hover:text-white'

  return (
    <Tag
      className={`${base} ${styles} ${className}`}
      whileHover={{ y: -2 }}
      whileTap={{ y: 0, scale: 0.98 }}
      {...props}
    >
      {children}
    </Tag>
  )
}
