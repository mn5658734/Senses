import { useState } from 'react'

export default function Rewrite() {
  const [original, setOriginal] = useState('')
  const [rewritten, setRewritten] = useState(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!original.trim()) return

    setLoading(true)
    setRewritten(null)

    try {
      const res = await fetch('/api/rewrite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: original.trim() }),
      })
      const data = await res.json()
      setRewritten(data.rewritten || data.message || 'No suggestion received.')
    } catch (err) {
      setRewritten('Communication intelligence is warming up. Try again in a moment.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Communication Intelligence</h1>
      <p style={styles.subtitle}>
        Paste a message you're about to send. Your twin will suggest a calmer, clearer version.
      </p>

      <form onSubmit={handleSubmit} style={styles.form}>
        <textarea
          value={original}
          onChange={(e) => setOriginal(e.target.value)}
          placeholder="e.g. Why has this not been done?"
          style={styles.textarea}
          rows={3}
          disabled={loading}
        />
        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? 'Rewriting...' : 'Get Suggested Message'}
        </button>
      </form>

      {rewritten && (
        <div style={styles.result}>
          <h3 style={styles.resultLabel}>Suggested message</h3>
          <p style={styles.resultText}>{rewritten}</p>
        </div>
      )}
    </div>
  )
}

const styles = {
  container: {
    maxWidth: 560,
  },
  title: {
    fontSize: '1.75rem',
    fontWeight: 700,
    marginBottom: '0.5rem',
  },
  subtitle: {
    color: 'var(--text-secondary)',
    marginBottom: '2rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  textarea: {
    width: '100%',
    padding: '1rem',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 8,
    color: 'var(--text-primary)',
    fontSize: '1rem',
    fontFamily: 'inherit',
    resize: 'vertical',
  },
  button: {
    padding: '0.75rem 1.5rem',
    background: 'var(--accent)',
    color: 'white',
    border: 'none',
    borderRadius: 8,
    fontSize: '1rem',
    fontWeight: 600,
    cursor: 'pointer',
  },
  result: {
    marginTop: '2rem',
    padding: '1.25rem',
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 12,
  },
  resultLabel: {
    fontSize: '0.75rem',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    color: 'var(--text-muted)',
    marginBottom: '0.5rem',
  },
  resultText: {
    color: 'var(--text-primary)',
    lineHeight: 1.6,
  },
}
