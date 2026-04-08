import { useState } from 'react'
import { motion } from 'framer-motion'

const ChevronIcon = ({ open }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{
      transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
      transition: 'transform 0.25s ease',
      color: 'var(--cyan)',
      flexShrink: 0,
    }}
    aria-hidden="true"
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
)

const faqs = [
  {
    q: "Is this against Instagram's terms of service?",
    a: "OutreachIQ generates personalized message drafts — you send them manually. It does not automate message sending or scrape private data. The Apify scraper reads public profile information only. The tool is designed to assist, not replace, human-initiated contact.",
  },
  {
    q: "How personalized are the DMs really?",
    a: "Very. The AI reads the prospect's bio, recent posts, niche indicators, and engagement patterns. It references specific content they've posted, their visual style, or recent milestones — not generic placeholders. Every DM is unique to that profile.",
  },
  {
    q: "Can I use my own Claude API key?",
    a: "Yes. If you self-host the n8n workflow, you can connect your own Anthropic API key. The webhook architecture is fully customizable. Check the GitHub repo for setup instructions.",
  },
  {
    q: "Does it work for niches outside of Bangalore?",
    a: "Absolutely. Bangalore is one of many supported cities. The AI adapts its tone and local references based on the city you select. You can select 'Other' and the AI will generate a city-neutral DM that still sounds authentic.",
  },
  {
    q: "How do I set up the bulk automation?",
    a: "You'll need an n8n instance (self-hosted or cloud), an Apify account, and an Anthropic API key. Create a Google Sheet with Instagram handles in column A. Import the n8n workflow from the GitHub repo, configure your credentials, and trigger it. DMs land in your Telegram in minutes.",
  },
]

function AccordionItem({ q, a, isOpen, onToggle, index }) {
  return (
    <div
      className="rounded-xl overflow-hidden transition-all duration-200"
      style={{
        background: isOpen ? 'rgba(0,212,255,0.04)' : 'var(--bg-card)',
        border: `1px solid ${isOpen ? 'var(--border-cyan)' : 'var(--border-subtle)'}`,
      }}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left cursor-pointer"
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${index}`}
        id={`faq-question-${index}`}
      >
        <span
          className="text-sm font-semibold"
          style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--text-primary)' }}
        >
          {q}
        </span>
        <ChevronIcon open={isOpen} />
      </button>
      <div
        id={`faq-answer-${index}`}
        role="region"
        aria-labelledby={`faq-question-${index}`}
        className="accordion-content"
        style={{
          maxHeight: isOpen ? '300px' : '0',
          opacity: isOpen ? 1 : 0,
        }}
      >
        <div className="px-6 pb-5">
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}>
            {a}
          </p>
        </div>
      </div>
    </div>
  )
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
}

export default function HowItWorks() {
  const [openFaq, setOpenFaq] = useState(null)

  return (
    <main className="min-h-screen pt-24 pb-16" style={{ background: 'var(--bg-base)' }}>
      <div className="gradient-mesh fixed inset-0 pointer-events-none" aria-hidden="true">
        <div className="gradient-orb gradient-orb-1" style={{ opacity: 0.06 }} />
        <div className="gradient-orb gradient-orb-2" style={{ opacity: 0.05 }} />
      </div>

      {/* Header */}
      <div className="max-w-4xl mx-auto px-6 text-center mb-16 relative z-10">
        <motion.p
          className="text-xs font-semibold uppercase tracking-widest mb-3"
          style={{ color: 'var(--cyan)', fontFamily: 'Inter, sans-serif' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          Under the Hood
        </motion.p>
        <motion.h1
          className="text-4xl md:text-5xl font-extrabold mb-4"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          How OutreachIQ Works
        </motion.h1>
        <motion.p
          className="text-base max-w-xl mx-auto"
          style={{ color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          A full breakdown of the technology, process, and automation that powers every DM.
        </motion.p>
      </div>

      {/* ── SECTION 1: The Problem ── */}
      <section className="max-w-5xl mx-auto px-6 mb-20 relative z-10" aria-label="The problem">
        <motion.h2
          className="text-2xl md:text-3xl font-extrabold text-center mb-10"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          Manual outreach is broken
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Manual */}
          <motion.div
            className="rounded-xl p-7"
            style={{ background: 'rgba(239,68,68,0.05)', border: '1px solid rgba(239,68,68,0.2)' }}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <h3
              className="text-lg font-bold mb-5 flex items-center gap-2"
              style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#F87171' }}
            >
              <span aria-hidden="true">✕</span> Manual Outreach
            </h3>
            {[
              '2–4 hours to write 20 DMs',
              'Generic templates that feel spammy',
              'Copy-paste with name changes only',
              'Prospect ignores it immediately',
              'You give up after 3 rejections',
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 mb-3">
                <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: '#F87171' }} aria-hidden="true" />
                <p className="text-sm" style={{ color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}>{item}</p>
              </div>
            ))}
          </motion.div>

          {/* OutreachIQ */}
          <motion.div
            className="rounded-xl p-7"
            style={{ background: 'rgba(0,212,255,0.05)', border: '1px solid var(--border-cyan)' }}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
          >
            <h3
              className="text-lg font-bold mb-5 flex items-center gap-2"
              style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--cyan)' }}
            >
              <span aria-hidden="true">✓</span> OutreachIQ
            </h3>
            {[
              '50 DMs in 10 minutes flat',
              'Every DM references real profile data',
              'Unique message per prospect',
              'Higher reply rates and real conversations',
              'Runs while you sleep (bulk mode)',
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3 mb-3">
                <span className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ background: 'var(--cyan)' }} aria-hidden="true" />
                <p className="text-sm" style={{ color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}>{item}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── SECTION 2: Two Modes ── */}
      <section className="max-w-5xl mx-auto px-6 mb-20 relative z-10" aria-label="Two modes">
        <motion.h2
          className="text-2xl md:text-3xl font-extrabold text-center mb-10"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          Two ways to use OutreachIQ
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Website Mode */}
          <motion.div
            className="glass-card rounded-xl p-7 cursor-pointer"
            custom={0}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
              style={{ background: 'var(--cyan-dim)', border: '1px solid var(--border-cyan)' }}
              aria-hidden="true"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--cyan)' }}>
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--cyan)' }}>
              Website Mode
            </h3>
            <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}>
              Use the live tool on this website. Paste one Instagram handle, get one personalized DM in ~8 seconds. Copy and send.
            </p>
            <ul className="space-y-2">
              {['Instant results', 'No setup required', 'Single DM generation', 'Best for testing & quick wins'].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}>
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: 'var(--cyan)' }} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Bulk Mode */}
          <motion.div
            className="glass-card rounded-xl p-7 cursor-pointer"
            custom={1}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
              style={{ background: 'var(--violet-dim)', border: '1px solid var(--border-violet)' }}
              aria-hidden="true"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--violet)' }}>
                <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
              </svg>
            </div>
            <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--violet)' }}>
              Bulk Mode
            </h3>
            <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}>
              Drop 50 Instagram handles into a Google Sheet. Trigger the n8n workflow. Receive all 50 personalized DMs in Telegram in ~10 minutes.
            </p>
            <ul className="space-y-2">
              {['50 DMs in 10 minutes', 'Google Sheets input', 'Telegram delivery', 'Runs unattended, 24/7'].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}>
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: 'var(--violet)' }} aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* ── SECTION 4: FAQ ── */}
      <section className="max-w-3xl mx-auto px-6 mb-16 relative z-10" aria-label="Frequently asked questions">
        <motion.h2
          className="text-2xl md:text-3xl font-extrabold text-center mb-10"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
        >
          Frequently asked questions
        </motion.h2>

        <div className="space-y-3" role="list">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              role="listitem"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.35 }}
            >
              <AccordionItem
                q={faq.q}
                a={faq.a}
                isOpen={openFaq === i}
                onToggle={() => setOpenFaq(openFaq === i ? null : i)}
                index={i}
              />
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  )
}
