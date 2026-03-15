import { useState } from 'react'

export default function Companion() {
  const [message, setMessage] = useState('')
  const [response, setResponse] = useState(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    if (!message.trim()) return

    setLoading(true)
    setResponse(null)

    try {
      const res = await fetch('/api/companion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: message.trim() }),
      })
      const data = await res.json()
      setResponse(data.response || data.message || 'No response received.')
    } catch (err) {
      setResponse('Your AI companion is warming up. Try again in a moment.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>AI Companion</h1>
      <p style={styles.subtitle}>
        Share how you feel. Your digital twin will help you reflect and find clarity.
      </p>

      <form onSubmit={handleSubmit} style={styles.form}>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="e.g. I am feeling very stressed about the project deadline..."
          style={styles.textarea}
          rows={4}
          disabled={loading}
        />
        <button type="submit" style={styles.button} disabled={loading}>
          {loading ? 'Thinking...' : 'Get Twin Response'}
        </button>
      </form>

      {response && (
        <div style={styles.response}>
          <h3 style={styles.responseLabel}>Your Twin says</h3>
          <p style={styles.responseText}>{response}</p>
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
  response: {
    marginTop: '2rem',
    padding: '1.25rem',
    background: 'var(--accent-soft)',
    border: '1px solid var(--accent)',
    borderRadius: 12,
  },
  responseLabel: {
    fontSize: '0.75rem',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    color: 'var(--accent)',
    marginBottom: '0.5rem',
  },
  responseText: {
    color: 'var(--text-primary)',
    lineHeight: 1.6,
  },
}
