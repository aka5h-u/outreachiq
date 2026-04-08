import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const mockLeads = [
  {
    handle: '@priya.clicks',
    niche: 'Wedding Photographer',
    city: 'Mumbai',
    dm: "Priya, your golden-hour reel from the Worli shoot stopped me mid-scroll — the light work is genuinely stunning. Most photographers at your level lose bookings because their website doesn't do justice to their portfolio. I build sites specifically for wedding photographers — want a free audit of your current online presence?",
  },
  {
    handle: '@fitwith_arjun',
    niche: 'Fitness Coach',
    city: 'Bangalore',
    dm: "Arjun, the transformation you posted last Tuesday — 12 weeks, zero excuses — that caption alone is better marketing than most paid ads. But your booking link is buried three taps deep. I help fitness coaches turn their Instagram into an actual client pipeline. Free to show you what that looks like?",
  },
  {
    handle: '@neha.interiors',
    niche: 'Interior Designer',
    city: 'Delhi',
    dm: "Neha, the Lajpat Nagar living room project you posted is exactly the kind of work that should be on page 1 of Google — but right now it's only living on Instagram. I build portfolio sites for designers that actually bring in enquiries. Want me to take a quick look at what you have?",
  },
  {
    handle: '@spice.route.mumbai',
    niche: 'Restaurant',
    city: 'Mumbai',
    dm: "The biryani post from last Friday had 400+ saves — that's a signal people want to visit but can't find your booking flow easily. Most restaurants lose walk-ins because their Google profile and website aren't synced. I fix exactly that — want a 5-minute audit?",
  },
  {
    handle: '@realty_by_rohit',
    niche: 'Real Estate Agent',
    city: 'Hyderabad',
    dm: "Rohit, the Banjara Hills listing video you put out last week had great production — but the link in your bio goes to a generic page with no clear CTA. I help agents build lead-capture sites that convert profile visitors into calls. Happy to show you a quick example?",
  },
]

const StatusBadge = ({ status }) => {
  const styles = {
    pending: { bg: 'rgba(255,255,255,0.05)', color: 'var(--text-muted)', label: 'Pending' },
    scraping: { bg: 'rgba(251,191,36,0.1)', color: '#FBBF24', label: 'Scraping...' },
    generating: { bg: 'rgba(139,92,246,0.1)', color: 'var(--violet)', label: 'Generating...' },
    ready: { bg: 'rgba(34,197,94,0.1)', color: '#22C55E', label: 'Ready' },
  }
  const s = styles[status]
  return (
    <span
      className="text-xs px-2 py-0.5 rounded-full font-medium"
      style={{ background: s.bg, color: s.color, border: `1px solid ${s.color}33`, fontFamily: 'Inter, sans-serif' }}
    >
      {status === 'scraping' || status === 'generating' ? (
        <span className="flex items-center gap-1">
          <svg className="animate-spin" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
          </svg>
          {s.label}
        </span>
      ) : s.label}
    </span>
  )
}

export default function BulkDemo() {
  const [started, setStarted] = useState(false)
  const [leads, setLeads] = useState(mockLeads.map(l => ({ ...l, status: 'pending' })))
  const [expanded, setExpanded] = useState(null)
  const [done, setDone] = useState(false)
  const [telegram, setTelegram] = useState(false)
  const running = useRef(false)

  const runDemo = async () => {
    if (running.current) return
    running.current = true
    setStarted(true)
    setDone(false)
    setTelegram(false)
    setLeads(mockLeads.map(l => ({ ...l, status: 'pending' })))
    setExpanded(null)

    for (let i = 0; i < mockLeads.length; i++) {
      setLeads(prev => prev.map((l, idx) => idx === i ? { ...l, status: 'scraping' } : l))
      await delay(900)
      setLeads(prev => prev.map((l, idx) => idx === i ? { ...l, status: 'generating' } : l))
      await delay(1100)
      setLeads(prev => prev.map((l, idx) => idx === i ? { ...l, status: 'ready' } : l))
      await delay(300)
    }

    setDone(true)
    await delay(600)
    setTelegram(true)
    running.current = false
  }

  const reset = () => {
    running.current = false
    setStarted(false)
    setDone(false)
    setTelegram(false)
    setLeads(mockLeads.map(l => ({ ...l, status: 'pending' })))
    setExpanded(null)
  }

  const readyCount = leads.filter(l => l.status === 'ready').length

  return (
    <motion.div
      className="mt-16"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      {/* Section header */}
      <div className="text-center mb-8">
        <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: 'var(--violet)', fontFamily: 'Inter, sans-serif' }}>
          Bulk Mode — Coming Soon
        </p>
        <h2 className="text-2xl md:text-3xl font-extrabold mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
          Run a Full{' '}
          <span style={{ color: 'var(--violet)' }}>Outreach Campaign</span>
        </h2>
        <p className="text-sm max-w-md mx-auto" style={{ color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}>
          Drop 50 handles in a Google Sheet. OutreachIQ scrapes every profile, writes every DM, and notifies you on Telegram when it's done.
        </p>
      </div>

      {/* Demo panel */}
      <div
        className="rounded-2xl overflow-hidden max-w-3xl mx-auto"
        style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
      >
        {/* Top bar */}
        <div
          className="flex items-center justify-between px-5 py-3"
          style={{ borderBottom: '1px solid var(--border-subtle)', background: 'rgba(255,255,255,0.02)' }}
        >
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ background: '#FF5F57' }} />
            <div className="w-3 h-3 rounded-full" style={{ background: '#FEBC2E' }} />
            <div className="w-3 h-3 rounded-full" style={{ background: '#28C840' }} />
            <span className="ml-3 text-xs" style={{ color: 'var(--text-muted)', fontFamily: 'Inter, sans-serif' }}>
              n8n — OutreachIQ Bulk Workflow
            </span>
          </div>
          {started && (
            <span className="text-xs" style={{ color: 'var(--text-muted)', fontFamily: 'Inter, sans-serif' }}>
              {readyCount}/{mockLeads.length} ready
            </span>
          )}
        </div>

        {/* Leads table */}
        <div className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
          {leads.map((lead, i) => (
            <div key={lead.handle}>
              <div
                className="flex items-center gap-3 px-5 py-3 cursor-pointer transition-colors"
                style={{ background: expanded === i ? 'rgba(255,255,255,0.03)' : 'transparent' }}
                onClick={() => lead.status === 'ready' && setExpanded(expanded === i ? null : i)}
              >
                <span className="text-xs font-mono w-4 text-center" style={{ color: 'var(--text-muted)' }}>{i + 1}</span>
                <span className="text-sm font-medium flex-1" style={{ color: 'var(--text-primary)', fontFamily: 'Inter, sans-serif' }}>
                  {lead.handle}
                </span>
                <span className="text-xs hidden sm:block" style={{ color: 'var(--text-muted)', fontFamily: 'Inter, sans-serif' }}>
                  {lead.niche} · {lead.city}
                </span>
                <StatusBadge status={lead.status} />
                {lead.status === 'ready' && (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                    style={{ color: 'var(--text-muted)', transform: expanded === i ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                )}
              </div>

              <AnimatePresence>
                {expanded === i && lead.status === 'ready' && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div className="px-5 pb-4 pt-1 ml-7">
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}>
                        {lead.dm}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Bottom actions */}
        <div className="px-5 py-4" style={{ borderTop: '1px solid var(--border-subtle)' }}>
          {!started ? (
            <button onClick={runDemo} className="btn-primary px-6 py-2.5 text-sm" style={{ background: 'var(--violet)' }}>
              ▶ Run Demo Campaign
            </button>
          ) : done ? (
            <button onClick={reset} className="btn-ghost px-6 py-2.5 text-sm">
              ↺ Run Again
            </button>
          ) : (
            <p className="text-xs" style={{ color: 'var(--text-muted)', fontFamily: 'Inter, sans-serif' }}>
              Processing campaign...
            </p>
          )}
        </div>
      </div>

      {/* Telegram notification */}
      <AnimatePresence>
        {telegram && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-6 max-w-sm mx-auto rounded-2xl px-5 py-4 flex items-start gap-3"
            style={{ background: '#1A1F2E', border: '1px solid rgba(0,136,204,0.3)', boxShadow: '0 0 20px rgba(0,136,204,0.1)' }}
          >
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-white text-sm font-bold"
              style={{ background: '#0088CC' }}
            >
              ✈
            </div>
            <div>
              <p className="text-xs font-semibold mb-0.5" style={{ color: '#0088CC', fontFamily: 'Space Grotesk, sans-serif' }}>
                OutreachIQ Bot
              </p>
              <p className="text-sm" style={{ color: 'var(--text-primary)', fontFamily: 'Inter, sans-serif' }}>
                ✅ 5 DMs are ready for review in your sheet!
              </p>
              <p className="text-xs mt-1" style={{ color: 'var(--text-muted)', fontFamily: 'Inter, sans-serif' }}>
                just now
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

function delay(ms) {
  return new Promise(res => setTimeout(res, ms))
}
