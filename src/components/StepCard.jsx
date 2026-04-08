import { motion } from 'framer-motion'

export default function StepCard({ number, icon, title, description, delay = 0 }) {
  return (
    <motion.div
      className="glass-card rounded-xl p-6 flex-1 min-w-0 text-center relative cursor-pointer"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Step number */}
      <div
        className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
        style={{ background: 'var(--cyan)', color: '#0A0A0F', fontFamily: 'Space Grotesk, sans-serif' }}
        aria-hidden="true"
      >
        {number}
      </div>

      {/* Icon */}
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 mt-2"
        style={{ background: 'var(--cyan-dim)', border: '1px solid var(--border-cyan)' }}
        aria-hidden="true"
      >
        <span style={{ color: 'var(--cyan)' }}>{icon}</span>
      </div>

      <h3
        className="text-base font-semibold mb-2"
        style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--text-primary)' }}
      >
        {title}
      </h3>
      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}>
        {description}
      </p>
    </motion.div>
  )
}
