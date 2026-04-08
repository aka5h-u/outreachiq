import { useState, useEffect } from 'react'

const CopyIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
)

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

const RefreshIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polyline points="23 4 23 10 17 10" />
    <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
  </svg>
)

export default function DMCard({ dm, loading = false, tags = [], onRegenerate, charCount }) {
  const [copied, setCopied] = useState(false)
  const [displayText, setDisplayText] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  useEffect(() => {
    if (!dm) { setDisplayText(''); return }
    setDisplayText('')
    setIsTyping(true)
    let i = 0
    const speed = Math.max(10, Math.min(30, 3000 / dm.length))
    const interval = setInterval(() => {
      setDisplayText(dm.slice(0, i + 1))
      i++
      if (i >= dm.length) {
        clearInterval(interval)
        setIsTyping(false)
      }
    }, speed)
    return () => clearInterval(interval)
  }, [dm])

  const handleCopy = async () => {
    if (!dm) return
    try {
      await navigator.clipboard.writeText(dm)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback
      const el = document.createElement('textarea')
      el.value = dm
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  if (loading) {
    return (
      <div
        className="rounded-xl p-6 h-full min-h-64 flex flex-col items-center justify-center gap-4"
        style={{ background: 'var(--bg-card)', border: '1px solid var(--border-cyan)', boxShadow: '0 0 20px rgba(0,212,255,0.06)' }}
        aria-live="polite"
        aria-label="Generating DM"
      >
        <svg
          width="32" height="32" viewBox="0 0 24 24" fill="none"
          stroke="var(--cyan)" strokeWidth="2" strokeLinecap="round"
          className="animate-spin" aria-hidden="true"
        >
          <path d="M21 12a9 9 0 1 1-6.219-8.56" />
        </svg>
        <p className="text-sm font-medium" style={{ color: 'var(--cyan)', fontFamily: 'Space Grotesk, sans-serif' }}>
          Researching profile...
        </p>
        <p className="text-xs" style={{ color: 'var(--text-muted)', fontFamily: 'Inter, sans-serif' }}>
          Claude AI is writing your DM
        </p>
      </div>
    )
  }

  if (!dm) {
    return (
      <div
        className="rounded-xl p-6 h-full min-h-64 flex flex-col items-center justify-center gap-3"
        style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
      >
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--text-muted)' }} aria-hidden="true">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
        <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)', fontFamily: 'Space Grotesk, sans-serif' }}>
          Your DM will appear here
        </p>
        <p className="text-xs" style={{ color: 'var(--text-muted)', fontFamily: 'Inter, sans-serif' }}>
          Fill in the form and hit Generate
        </p>
      </div>
    )
  }

  return (
    <div
      className="rounded-xl p-6 flex flex-col gap-4 h-full"
      style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-cyan)',
        boxShadow: '0 0 20px rgba(0,212,255,0.06)',
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="w-2 h-2 rounded-full"
            style={{ background: 'var(--cyan)', boxShadow: '0 0 6px var(--cyan)' }}
            aria-hidden="true"
          />
          <span className="text-xs font-semibold" style={{ color: 'var(--cyan)', fontFamily: 'Space Grotesk, sans-serif' }}>
            Generated DM
          </span>
        </div>
        {charCount !== undefined && (
          <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'var(--violet-dim)', color: 'var(--violet)', border: '1px solid var(--border-violet)', fontFamily: 'Inter, sans-serif' }}>
            {charCount} chars
          </span>
        )}
      </div>

      {/* DM text */}
      <div className="flex-1">
        <p
          className="text-sm leading-relaxed whitespace-pre-wrap"
          style={{ color: 'var(--text-primary)', fontFamily: 'Inter, sans-serif', minHeight: '120px' }}
        >
          {displayText}
          {isTyping && <span className="typewriter-cursor" aria-hidden="true" />}
        </p>
      </div>

      {/* Tags */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-2.5 py-1 rounded-full"
              style={{
                background: 'rgba(0,212,255,0.08)',
                color: 'var(--cyan)',
                border: '1px solid rgba(0,212,255,0.2)',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2 mt-auto">
        <button
          onClick={handleCopy}
          disabled={isTyping}
          className="btn-primary flex items-center gap-2 px-4 py-2 text-sm flex-1 justify-center"
          aria-label="Copy DM to clipboard"
        >
          {copied ? (
            <>
              <CheckIcon />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <CopyIcon />
              <span>Copy DM</span>
            </>
          )}
        </button>
        {onRegenerate && (
          <button
            onClick={onRegenerate}
            disabled={isTyping}
            className="btn-ghost flex items-center gap-2 px-4 py-2 text-sm"
            aria-label="Regenerate DM"
          >
            <RefreshIcon />
            <span className="hidden sm:inline">Regenerate</span>
          </button>
        )}
      </div>
    </div>
  )
}
