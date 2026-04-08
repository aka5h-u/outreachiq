import { motion } from 'framer-motion'

const StarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style={{ color: '#00D4FF' }} aria-hidden="true">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
)

export default function TestimonialCard({ quote, name, role, city, avatarSeed, delay = 0 }) {
  return (
    <motion.div
      className="glass-card rounded-xl p-6 flex flex-col gap-4 cursor-pointer"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -3 }}
    >
      {/* Stars */}
      <div className="flex gap-1" aria-label="5 stars">
        {[...Array(5)].map((_, i) => <StarIcon key={i} />)}
      </div>

      {/* Quote */}
      <p
        className="text-sm leading-relaxed italic"
        style={{ color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}
      >
        "{quote}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-3 mt-auto">
        <img
          src={`https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=1A1A2A&color=00D4FF&size=40&bold=true`}
          alt={`Avatar of ${name}`}
          width="40"
          height="40"
          className="rounded-full border"
          style={{ borderColor: 'var(--border-cyan)' }}
        />
        <div>
          <p className="text-sm font-semibold" style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--text-primary)' }}>
            {name}
          </p>
          <p className="text-xs" style={{ color: 'var(--text-muted)', fontFamily: 'Inter, sans-serif' }}>
            {role}, {city}
          </p>
        </div>
      </div>
    </motion.div>
  )
}
