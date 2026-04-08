import { useState } from 'react'
import { motion } from 'framer-motion'
import { useGenerateDM } from '../hooks/useGenerateDM'
import DMCard from '../components/DMCard'
import LoadingSpinner from '../components/LoadingSpinner'
import BulkDemo from '../components/BulkDemo'

const AtIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94" />
  </svg>
)

const AlertIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
)

const niches = [
  'Wedding Photographer',
  'Fitness Coach',
  'Interior Designer',
  'Restaurant',
  'Real Estate Agent',
  'Fashion Brand',
  'Dentist',
  'Salon & Spa',
  'Personal Trainer',
  'Other',
]

const cities = [
  'Bangalore',
  'Mumbai',
  'Delhi',
  'Hyderabad',
  'Chennai',
  'Other',
]

function extractTags(niche, city) {
  const nicheTag = '#' + niche.toLowerCase().replace(/\s+/g, '').replace(/&/g, '')
  const cityTag = '#' + city.toLowerCase()
  return [nicheTag, '#personalized', cityTag, '#recentpost']
}

export default function Tool() {
  const [handle, setHandle] = useState('')
  const [niche, setNiche] = useState('')
  const [city, setCity] = useState('')
  const [formError, setFormError] = useState('')

  const { dm, loading, error, generate, reset } = useGenerateDM()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setFormError('')

    const cleanHandle = handle.trim().replace(/^@/, '')
    if (!cleanHandle) {
      setFormError('Please enter an Instagram handle.')
      return
    }
    if (!niche) {
      setFormError('Please select a business niche.')
      return
    }
    if (!city) {
      setFormError('Please select a city.')
      return
    }

    await generate({ handle: `@${cleanHandle}`, niche, city })
  }

  const handleRegenerate = () => {
    reset()
    handleSubmit({ preventDefault: () => {} })
  }

  const tags = niche && city ? extractTags(niche, city) : []

  return (
    <main className="min-h-screen pt-24 pb-16 px-6" style={{ background: 'var(--bg-base)' }}>
      {/* Background glow */}
      <div className="gradient-mesh fixed inset-0 pointer-events-none" aria-hidden="true">
        <div className="gradient-orb gradient-orb-1" style={{ opacity: 0.07 }} />
        <div className="gradient-orb gradient-orb-2" style={{ opacity: 0.06 }} />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-3"
            style={{ color: 'var(--cyan)', fontFamily: 'Inter, sans-serif' }}
          >
            Live DM Generator
          </p>
          <h1 className="text-3xl md:text-5xl font-extrabold mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Generate Your{' '}
            <span className="gradient-text">Personalized DM</span>
          </h1>
          <p className="text-base max-w-lg mx-auto" style={{ color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}>
            Paste a handle. Pick a niche. Get a DM that sounds human, converts like a pro.
          </p>
        </motion.div>

        {/* Split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* ── LEFT: Input panel ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <div
              className="rounded-2xl p-7"
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <h2
                className="text-lg font-bold mb-6"
                style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--text-primary)' }}
              >
                Prospect Details
              </h2>

              <form onSubmit={handleSubmit} noValidate>
                {/* Instagram handle */}
                <div className="mb-5">
                  <label
                    htmlFor="handle"
                    className="block text-sm font-medium mb-2"
                    style={{ fontFamily: 'Inter, sans-serif', color: 'var(--text-secondary)' }}
                  >
                    Instagram Handle
                  </label>
                  <div className="relative">
                    <span
                      className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      style={{ color: 'var(--cyan)' }}
                      aria-hidden="true"
                    >
                      <AtIcon />
                    </span>
                    <input
                      id="handle"
                      type="text"
                      value={handle}
                      onChange={(e) => setHandle(e.target.value)}
                      placeholder="username"
                      autoComplete="off"
                      spellCheck="false"
                      disabled={loading}
                      className="w-full pl-9 pr-4 py-3 rounded-xl text-sm transition-all duration-200 outline-none"
                      style={{
                        background: 'rgba(255,255,255,0.04)',
                        border: '1px solid var(--border-subtle)',
                        color: 'var(--text-primary)',
                        fontFamily: 'Inter, sans-serif',
                      }}
                      onFocus={(e) => { e.target.style.borderColor = 'var(--cyan)'; e.target.style.boxShadow = '0 0 0 3px rgba(0,212,255,0.1)' }}
                      onBlur={(e) => { e.target.style.borderColor = 'var(--border-subtle)'; e.target.style.boxShadow = 'none' }}
                    />
                  </div>
                </div>

                {/* Niche */}
                <div className="mb-5">
                  <label
                    htmlFor="niche"
                    className="block text-sm font-medium mb-2"
                    style={{ fontFamily: 'Inter, sans-serif', color: 'var(--text-secondary)' }}
                  >
                    Business Niche
                  </label>
                  <select
                    id="niche"
                    value={niche}
                    onChange={(e) => setNiche(e.target.value)}
                    disabled={loading}
                    className="w-full px-4 py-3 rounded-xl text-sm transition-all duration-200 outline-none appearance-none cursor-pointer"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid var(--border-subtle)',
                      color: niche ? 'var(--text-primary)' : 'var(--text-muted)',
                      fontFamily: 'Inter, sans-serif',
                    }}
                    onFocus={(e) => { e.target.style.borderColor = 'var(--cyan)'; e.target.style.boxShadow = '0 0 0 3px rgba(0,212,255,0.1)' }}
                    onBlur={(e) => { e.target.style.borderColor = 'var(--border-subtle)'; e.target.style.boxShadow = 'none' }}
                  >
                    <option value="" disabled style={{ background: '#1A1A2A', color: 'var(--text-muted)' }}>Select niche...</option>
                    {niches.map((n) => (
                      <option key={n} value={n} style={{ background: '#1A1A2A', color: 'var(--text-primary)' }}>{n}</option>
                    ))}
                  </select>
                </div>

                {/* City */}
                <div className="mb-7">
                  <label
                    htmlFor="city"
                    className="block text-sm font-medium mb-2"
                    style={{ fontFamily: 'Inter, sans-serif', color: 'var(--text-secondary)' }}
                  >
                    City
                  </label>
                  <select
                    id="city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    disabled={loading}
                    className="w-full px-4 py-3 rounded-xl text-sm transition-all duration-200 outline-none appearance-none cursor-pointer"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid var(--border-subtle)',
                      color: city ? 'var(--text-primary)' : 'var(--text-muted)',
                      fontFamily: 'Inter, sans-serif',
                    }}
                    onFocus={(e) => { e.target.style.borderColor = 'var(--cyan)'; e.target.style.boxShadow = '0 0 0 3px rgba(0,212,255,0.1)' }}
                    onBlur={(e) => { e.target.style.borderColor = 'var(--border-subtle)'; e.target.style.boxShadow = 'none' }}
                  >
                    <option value="" disabled style={{ background: '#1A1A2A', color: 'var(--text-muted)' }}>Select city...</option>
                    {cities.map((c) => (
                      <option key={c} value={c} style={{ background: '#1A1A2A', color: 'var(--text-primary)' }}>{c}</option>
                    ))}
                  </select>
                </div>

                {/* Form error */}
                {formError && (
                  <div
                    className="flex items-center gap-2 text-sm mb-4 px-3 py-2.5 rounded-lg"
                    style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#F87171', fontFamily: 'Inter, sans-serif' }}
                    role="alert"
                  >
                    <AlertIcon />
                    {formError}
                  </div>
                )}

                {/* API error */}
                {error && (
                  <div
                    className="flex items-center gap-2 text-sm mb-4 px-3 py-2.5 rounded-lg"
                    style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#F87171', fontFamily: 'Inter, sans-serif' }}
                    role="alert"
                  >
                    <AlertIcon />
                    {error}
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full py-3.5 text-base"
                  aria-busy={loading}
                >
                  {loading ? (
                    <LoadingSpinner text="Researching profile..." />
                  ) : (
                    'Generate DM'
                  )}
                </button>

                <p
                  className="text-xs text-center mt-3"
                  style={{ color: 'var(--text-muted)', fontFamily: 'Inter, sans-serif' }}
                >
                  Powered by Claude AI + Apify
                </p>
              </form>
            </div>
          </motion.div>

          {/* ── RIGHT: Output panel ── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="lg:sticky lg:top-28"
          >
            <DMCard
              dm={dm}
              loading={loading}
              tags={dm ? tags : []}
              onRegenerate={dm ? handleRegenerate : undefined}
              charCount={dm ? dm.length : undefined}
            />
          </motion.div>
        </div>

        {/* Bottom info */}
        <BulkDemo />

        <motion.p
          className="text-xs text-center mt-10"
          style={{ color: 'var(--text-muted)', fontFamily: 'Inter, sans-serif', maxWidth: '480px', margin: '2.5rem auto 0' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          No webhook URL configured? The tool runs in demo mode with sample output. Add{' '}
          <code style={{ color: 'var(--cyan)', fontFamily: 'monospace' }}>VITE_N8N_WEBHOOK_URL</code>{' '}
          to your <code style={{ color: 'var(--cyan)', fontFamily: 'monospace' }}>.env</code> to connect your n8n workflow.
        </motion.p>
      </div>
    </main>
  )
}
