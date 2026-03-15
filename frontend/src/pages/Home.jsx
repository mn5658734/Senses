export default function Home() {
  return (
    <div style={styles.container}>
      <section style={styles.hero}>
        <h1 style={styles.title}>Your Digital Twin</h1>
        <p style={styles.subtitle}>
          A wiser, calmer version of you — powered by AI. Think before reacting,
          communicate better, and make balanced decisions.
        </p>
      </section>

      <section style={styles.features}>
        <h2 style={styles.sectionTitle}>Core Capabilities</h2>
        <div style={styles.grid}>
          <FeatureCard
            title="AI Companion"
            description="Voice journaling, emotional analysis, and reflection prompts."
          />
          <FeatureCard
            title="Fraud Detection"
            description="Real-time scam alerts. Protect your OTP and credentials."
          />
          <FeatureCard
            title="Communication Intelligence"
            description="Tone analysis and response rewriting for better conversations."
          />
          <FeatureCard
            title="Emotional Awareness"
            description="Mood tracking, stress detection, and burnout prediction."
          />
          <FeatureCard
            title="Decision Guidance"
            description="Reflect before acting. Get advice when you need it most."
          />
        </div>
      </section>
    </div>
  )
}

function FeatureCard({ title, description }) {
  return (
    <div style={styles.card}>
      <h3 style={styles.cardTitle}>{title}</h3>
      <p style={styles.cardDesc}>{description}</p>
    </div>
  )
}

const styles = {
  container: {
    maxWidth: 800,
  },
  hero: {
    marginBottom: '3rem',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: 700,
    marginBottom: '1rem',
    letterSpacing: '-0.02em',
  },
  subtitle: {
    fontSize: '1.125rem',
    color: 'var(--text-secondary)',
    lineHeight: 1.7,
  },
  features: {
    marginTop: '2rem',
  },
  sectionTitle: {
    fontSize: '1.25rem',
    fontWeight: 600,
    marginBottom: '1.5rem',
    color: 'var(--text-secondary)',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
    gap: '1rem',
  },
  card: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 12,
    padding: '1.25rem',
    transition: 'border-color 0.2s',
  },
  cardTitle: {
    fontSize: '1rem',
    fontWeight: 600,
    marginBottom: '0.5rem',
  },
  cardDesc: {
    fontSize: '0.875rem',
    color: 'var(--text-secondary)',
    lineHeight: 1.5,
  },
}
