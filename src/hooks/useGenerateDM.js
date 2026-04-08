import { useState, useCallback } from 'react'

export function useGenerateDM() {
  const [dm, setDm] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const generate = useCallback(async ({ handle, niche, city }) => {
    setLoading(true)
    setError(null)
    setDm(null)

    const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL

    if (!webhookUrl) {
      // Demo mode — return a realistic fake DM after a delay
      await new Promise((r) => setTimeout(r, 2200))
      const demo = `Hey ${handle.replace('@', '')}! 👋

I came across your profile and honestly loved the way you captured that golden-hour shot from last week — the depth and warmth you bring to your work is something else.

I'm reaching out because I help ${niche.toLowerCase()}s in ${city} get more clients through personalized outreach. Given the quality of your portfolio, I think you're leaving a lot on the table without a proper lead gen system.

Would love to show you how just 10 minutes a day can turn your Instagram into a client magnet. Open to a quick 15-min chat?`
      setDm(demo)
      setLoading(false)
      return
    }

    try {
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ handle, niche, city }),
      })

      if (!res.ok) {
        throw new Error(`Request failed with status ${res.status}`)
      }

      const data = await res.json()
      if (!data?.dm) throw new Error('Invalid response from server')
      setDm(data.dm)
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [])

  const reset = useCallback(() => {
    setDm(null)
    setError(null)
  }, [])

  return { dm, loading, error, generate, reset }
}
