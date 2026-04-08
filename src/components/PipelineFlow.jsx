const nodes = [
  {
    id: 1,
    label: 'Instagram Handle',
    sub: 'User Input',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: 2,
    label: 'n8n Webhook',
    sub: 'Automation Hub',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
  {
    id: 3,
    label: 'Apify Scraper',
    sub: 'Profile Research',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
  },
  {
    id: 4,
    label: 'Claude AI',
    sub: 'Message Writer',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z" />
        <path d="M12 8v4l3 3" />
      </svg>
    ),
  },
  {
    id: 5,
    label: 'Personalized DM',
    sub: 'Ready to Send',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="20 6 9 17 4 12" />
      </svg>
    ),
  },
]

const ArrowIcon = () => (
  <svg width="20" height="10" viewBox="0 0 20 10" fill="none" className="shrink-0" aria-hidden="true">
    <path d="M0 5 H16 M12 1 L18 5 L12 9" stroke="url(#arrow-grad)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    <defs>
      <linearGradient id="arrow-grad" x1="0" y1="0" x2="20" y2="0" gradientUnits="userSpaceOnUse">
        <stop stopColor="#00D4FF" stopOpacity="0.4" />
        <stop offset="1" stopColor="#7B61FF" stopOpacity="0.4" />
      </linearGradient>
    </defs>
  </svg>
)

export default function PipelineFlow() {
  return (
    <div
      className="rounded-2xl p-6 md:p-8 overflow-x-auto"
      style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
      role="img"
      aria-label="Pipeline flow: Instagram Handle to n8n Webhook to Apify Scraper to Claude AI to Personalized DM"
    >
      <div className="flex items-center gap-2 md:gap-3 min-w-max mx-auto justify-center">
        {nodes.map((node, i) => (
          <div key={node.id} className="flex items-center gap-2 md:gap-3">
            <div
              className={`pipeline-node-${node.id} rounded-xl p-3 md:p-4 flex flex-col items-center gap-2 w-28 md:w-32`}
              style={{
                background: 'rgba(0,212,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
                transition: 'box-shadow 0.3s, border-color 0.3s',
              }}
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ background: 'var(--cyan-dim)', color: 'var(--cyan)' }}
              >
                {node.icon}
              </div>
              <div className="text-center">
                <p className="text-xs font-semibold leading-tight" style={{ fontFamily: 'Space Grotesk, sans-serif', color: 'var(--text-primary)' }}>
                  {node.label}
                </p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)', fontFamily: 'Inter, sans-serif' }}>
                  {node.sub}
                </p>
              </div>
            </div>
            {i < nodes.length - 1 && <ArrowIcon />}
          </div>
        ))}
      </div>
    </div>
  )
}
