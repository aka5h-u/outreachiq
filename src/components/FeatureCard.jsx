import { motion } from 'framer-motion'

export default function FeatureCard({ icon, title, description, delay = 0 }) {
  return (
    <motion.div
      className="glass-card rounded-xl p-6 cursor-pointer"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3 }}
    >
      <div
        className="w-11 h-11 rounded-lg flex items-center justify-center mb-4"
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
