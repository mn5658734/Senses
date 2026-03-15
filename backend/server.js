import express from 'express'
import cors from 'cors'

const app = express()
const PORT = process.env.PORT || 4000

app.use(cors())
app.use(express.json())

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'senses-api' })
})

// AI Companion - emotional support & reflection
app.post('/api/companion', (req, res) => {
  const { message } = req.body || {}
  if (!message) {
    return res.status(400).json({ error: 'Message is required' })
  }

  // Placeholder: In production, integrate with LLM (OpenAI, Anthropic, etc.)
  const responses = [
    "You sound overwhelmed. Taking a short break may help you regain focus.",
    "It's okay to feel stressed. Try stepping back and breathing for a moment.",
    "Your feelings are valid. Consider what would help you feel more grounded.",
  ]
  const response = responses[Math.floor(Math.random() * responses.length)]

  res.json({ response })
})

// Communication Intelligence - message rewriting
app.post('/api/rewrite', (req, res) => {
  const { message } = req.body || {}
  if (!message) {
    return res.status(400).json({ error: 'Message is required' })
  }

  // Placeholder: In production, integrate with LLM for tone-aware rewriting
  const lower = message.toLowerCase()
  let rewritten = message

  if (lower.includes('why') && (lower.includes('not') || lower.includes("hasn't"))) {
    rewritten = "Could you please update me on the progress of this?"
  } else if (lower.includes('urgent') || lower.includes('asap')) {
    rewritten = "When you have a moment, I'd appreciate your input on this."
  }

  res.json({ rewritten })
})

// Fraud detection placeholder (for future integration)
app.post('/api/fraud-check', (req, res) => {
  const { text } = req.body || {}
  const fraudSignals = ['otp', 'password', 'bank details', 'urgent', 'verify', 'suspended']
  const lower = (text || '').toLowerCase()
  const risk = fraudSignals.some(s => lower.includes(s)) ? 0.7 : 0.1

  res.json({ risk, alert: risk > 0.6 })
})

app.listen(PORT, () => {
  console.log(`Senses API running at http://localhost:${PORT}`)
})
