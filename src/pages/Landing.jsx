import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import FeatureCard from '../components/FeatureCard'
import StepCard from '../components/StepCard'
import TestimonialCard from '../components/TestimonialCard'

// SVG Icons
const BoltIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
)
const UsersIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
)
const TargetIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </svg>
)
const CopyIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
)
const WorkflowIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="4" height="4" rx="1" /><rect x="17" y="3" width="4" height="4" rx="1" />
    <rect x="17" y="17" width="4" height="4" rx="1" /><rect x="3" y="17" width="4" height="4" rx="1" />
    <line x1="7" y1="5" x2="17" y2="5" /><line x1="19" y1="7" x2="19" y2="17" />
    <line x1="17" y1="19" x2="7" y2="19" /><line x1="5" y1="17" x2="5" y2="7" />
  </svg>
)
const BrainIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-1.14z" />
    <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-1.14z" />
  </svg>
)
const InstagramIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
)
const SearchIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
)
const MessageIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
)
const ArrowDownIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="12" y1="5" x2="12" y2="19" />
    <polyline points="19 12 12 19 5 12" />
  </svg>
)

// Animated counter
function AnimatedCounter({ target, suffix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const hasRun = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasRun.current) {
          hasRun.current = true
          let start = 0
          const duration = 1500
          const step = (timestamp) => {
            if (!start) start = timestamp
            const progress = Math.min((timestamp - start) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            setCount(Math.floor(eased * target))
            if (progress < 1) requestAnimationFrame(step)
          }
          requestAnimationFrame(step)
        }
      },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])

  return (
    <span ref={ref} className="counter">
      {count}{suffix}
    </span>
  )
}

// Hero DM mockup card
function HeroDMCard() {
  return (
    <div
      className="levitate rounded-2xl p-5 max-w-sm mx-auto"
      style={{
        background: 'rgba(26,26,42,0.9)',
        border: '1px solid rgba(0,212,255,0.3)',
        boxShadow: '0 0 40px rgba(0,212,255,0.12), 0 20px 60px rgba(0,0,0,0.5)',
        backdropFilter: 'blur(20px)',
      }}
    >
      <div className="flex items-center gap-2.5 mb-3">
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold"
          style={{ background: 'var(--cyan-dim)', color: 'var(--cyan)', border: '1px solid var(--border-cyan)', fontFamily: 'Space Grotesk, sans-serif' }}
          aria-hidden="true"
        >
          RM
        </div>
        <div>
          <p className="text-xs font-semibold" style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--text-primary)' }}>@rahul.captures</p>
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Wedding Photographer · Bangalore</p>
        </div>
        <div
          className="ml-auto flex items-center gap-1 text-xs px-2 py-0.5 rounded-full"
          style={{ background: 'rgba(0,212,255,0.1)', color: 'var(--cyan)', border: '1px solid rgba(0,212,255,0.2)' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
          AI
        </div>
      </div>
      <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}>
        Hey Rahul! Loved the golden-hour series you posted last week — the way you capture emotion in candid shots is genuinely rare. I help wedding photographers in Bangalore get 3–5 new inquiries every month without cold calling. Want to see how?
      </p>
      <div className="flex gap-1.5 mt-3 flex-wrap">
        {['#weddingphotog', '#recentpost', '#bangalore'].map((t) => (
          <span
            key={t}
            className="text-xs px-2 py-0.5 rounded-full"
            style={{ background: 'rgba(123,97,255,0.1)', color: 'var(--violet)', border: '1px solid rgba(123,97,255,0.2)' }}
          >
            {t}
          </span>
        ))}
      </div>
      <div className="flex items-center gap-2 mt-3 pt-3" style={{ borderTop: '1px solid var(--border-subtle)' }}>
        <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Generated in 8.2s · Claude AI</span>
      </div>
    </div>
  )
}

const features = [
  { icon: <BrainIcon />, title: 'AI Personalization', description: 'References real content from their profile — posts, bio, niche — so every DM feels handcrafted.' },
  { icon: <UsersIcon />, title: 'Bulk Automation', description: 'Process 50 handles from a Google Sheet via n8n. Get all DMs delivered to Telegram in minutes.' },
  { icon: <TargetIcon />, title: 'Niche Targeting', description: 'Built for photographers, coaches, designers, dentists — optimized tone and hooks per niche.' },
  { icon: <CopyIcon />, title: 'One-Click Copy', description: 'Copy the full DM instantly. Paste directly to Instagram DMs. Zero friction from generation to send.' },
  { icon: <WorkflowIcon />, title: 'n8n Powered', description: 'Enterprise-grade automation under the hood. Reliable, scalable, and runs 24/7 without you.' },
  { icon: <BrainIcon />, title: 'Claude AI Engine', description: "Powered by Anthropic's Claude — the same AI trusted by enterprises for human-like, thoughtful writing." },
]

const testimonials = [
  {
    quote: "Got 3 replies in my first campaign. The DMs actually sound like me, not some template. Zero cringe factor.",
    name: 'Rahul M.',
    role: 'Web Designer',
    city: 'Bangalore',
  },
  {
    quote: "I used to spend 2 hours writing 20 DMs. Now I do 50 in 10 minutes and they're way better. This is a cheat code.",
    name: 'Priya S.',
    role: 'Wedding Photographer',
    city: 'Mumbai',
  },
  {
    quote: "Signed a ₹45K client from the first batch. OutreachIQ is now part of my weekly system, no exceptions.",
    name: 'Arjun K.',
    role: 'Fitness Coach',
    city: 'Hyderabad',
  },
]

export default function Landing() {
  const howItWorksRef = useRef(null)

  const scrollToHowItWorks = () => {
    howItWorksRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <main>
      {/* ── HERO ── */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-16 overflow-hidden"
        style={{ background: 'var(--bg-base)' }}
        aria-label="Hero section"
      >
        {/* Animated background */}
        <div className="gradient-mesh" aria-hidden="true">
          <div className="gradient-orb gradient-orb-1" />
          <div className="gradient-orb gradient-orb-2" />
          <div className="gradient-orb gradient-orb-3" />
        </div>
        <div className="dot-grid" aria-hidden="true" />

        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-8"
            style={{
              background: 'rgba(0,212,255,0.08)',
              border: '1px solid rgba(0,212,255,0.2)',
              color: 'var(--cyan)',
              fontFamily: 'Inter, sans-serif',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" aria-hidden="true" />
            Powered by Claude AI + Apify + n8n
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6"
            style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--text-primary)', lineHeight: '1.2' }}
          >
            <span className="gradient-text">Personalized DMs.</span>
            <br />
            In 8 Seconds.
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10"
            style={{ color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}
          >
            Paste an Instagram handle. Get a cold DM that{' '}
            <strong style={{ color: 'var(--text-primary)' }}>actually converts.</strong>
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              to="/tool"
              className="btn-primary pulse-glow px-8 py-3.5 text-base w-full sm:w-auto text-center"
            >
              Try It Free
            </Link>
            <button
              onClick={scrollToHowItWorks}
              className="btn-ghost px-8 py-3.5 text-base w-full sm:w-auto flex items-center justify-center gap-2"
            >
              <span>See How It Works</span>
              <ArrowDownIcon />
            </button>
          </motion.div>
        </div>

        {/* Hero DM Card */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 mt-16 w-full max-w-sm mx-auto"
        >
          <HeroDMCard />
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
          aria-hidden="true"
        >
          <div
            className="w-px h-8 rounded-full"
            style={{ background: 'linear-gradient(to bottom, var(--cyan), transparent)' }}
          />
        </motion.div>
      </section>

      {/* ── STATS BAR ── */}
      <section
        className="py-12 border-y"
        style={{ borderColor: 'var(--border-subtle)', background: 'var(--bg-surface)' }}
        aria-label="Key statistics"
      >
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {[
              { label: '50 DMs in 10 minutes', value: 50, suffix: ' DMs' },
              { label: 'Per message generation', value: 8, suffix: ' seconds' },
              { label: 'Generic templates used', value: 0, suffix: '' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="flex flex-col gap-1"
              >
                <p
                  className="text-4xl font-extrabold neon-text"
                  style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  aria-label={`${stat.value}${stat.suffix} — ${stat.label}`}
                >
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-sm" style={{ color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}>
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section
        ref={howItWorksRef}
        id="how-it-works"
        className="py-20 px-6"
        style={{ background: 'var(--bg-base)' }}
        aria-label="How it works"
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--cyan)', fontFamily: 'Inter, sans-serif' }}>
              The Process
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Three steps. Eight seconds.
            </h2>
          </motion.div>

          <div className="flex flex-col md:flex-row items-start gap-6 relative">
            <StepCard
              number="1"
              icon={<InstagramIcon />}
              title="Paste Instagram Handle"
              description="Drop in any Instagram username. That's literally it — no scraping, no CSV uploads."
              delay={0}
            />
            <div className="step-connector hidden md:block mt-16" aria-hidden="true" />
            <StepCard
              number="2"
              icon={<SearchIcon />}
              title="AI Researches the Profile"
              description="Apify scrapes their latest posts, bio, and niche signals. Claude reads it all in real-time."
              delay={0.1}
            />
            <div className="step-connector hidden md:block mt-16" aria-hidden="true" />
            <StepCard
              number="3"
              icon={<MessageIcon />}
              title="Get a Personalized DM"
              description="A hyper-personalized, conversion-optimized cold DM — ready to copy and send in 8 seconds."
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section
        className="py-20 px-6"
        style={{ background: 'var(--bg-surface)' }}
        aria-label="Features"
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--cyan)', fontFamily: 'Inter, sans-serif' }}>
              Features
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Everything you need to{' '}
              <span className="gradient-text">win clients</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <FeatureCard
                key={f.title}
                icon={f.icon}
                title={f.title}
                description={f.description}
                delay={i * 0.07}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section
        className="py-20 px-6"
        style={{ background: 'var(--bg-base)' }}
        aria-label="Testimonials"
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--cyan)', fontFamily: 'Inter, sans-serif' }}>
              Social Proof
            </p>
            <h2 className="text-3xl md:text-4xl font-extrabold" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Freelancers who mean business
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.name} {...t} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section
        className="py-20 px-6"
        style={{ background: 'var(--bg-surface)' }}
        aria-label="Call to action"
      >
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div
            className="rounded-2xl p-10 md:p-14 relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, rgba(0,212,255,0.06) 0%, rgba(123,97,255,0.06) 100%)',
              border: '1px solid rgba(0,212,255,0.2)',
            }}
          >
            <div className="gradient-mesh" aria-hidden="true">
              <div className="gradient-orb gradient-orb-1" style={{ opacity: 0.08, width: 400, height: 400, top: '-150px', right: '-100px' }} />
            </div>
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Ready to win more clients?
              </h2>
              <p className="text-base mb-8" style={{ color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif', maxWidth: '520px', margin: '0 auto 2rem' }}>
                OutreachIQ helps freelancers win more clients by automatically researching prospects on Instagram and writing personalized cold DMs using AI — cutting 8 hours of manual work down to 10 minutes.
              </p>
              <Link
                to="/tool"
                className="btn-primary pulse-glow inline-block px-10 py-4 text-base"
              >
                Start for Free — No CC Required
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  )
}
