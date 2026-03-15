import { Outlet, NavLink } from 'react-router-dom'

export default function Layout() {
  return (
    <div style={styles.layout}>
      <header style={styles.header}>
        <NavLink to="/" style={styles.logo}>
          Senses
        </NavLink>
        <nav style={styles.nav}>
          <NavLink
            to="/"
            style={({ isActive }) => ({ ...styles.navLink, ...(isActive ? styles.navLinkActive : {}) })}
          >
            Home
          </NavLink>
          <NavLink
            to="/companion"
            style={({ isActive }) => ({ ...styles.navLink, ...(isActive ? styles.navLinkActive : {}) })}
          >
            Companion
          </NavLink>
          <NavLink
            to="/rewrite"
            style={({ isActive }) => ({ ...styles.navLink, ...(isActive ? styles.navLinkActive : {}) })}
          >
            Rewrite
          </NavLink>
        </nav>
      </header>
      <main style={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}

const styles = {
  layout: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '1rem 2rem',
    background: 'var(--bg-secondary)',
    borderBottom: '1px solid var(--border)',
  },
  logo: {
    fontSize: '1.25rem',
    fontWeight: 700,
    color: 'var(--text-primary)',
    textDecoration: 'none',
  },
  nav: {
    display: 'flex',
    gap: '1.5rem',
  },
  navLink: {
    color: 'var(--text-secondary)',
    textDecoration: 'none',
    fontWeight: 500,
    transition: 'color 0.2s',
  },
  navLinkActive: {
    color: 'var(--accent)',
  },
  main: {
    flex: 1,
    padding: '2rem',
    maxWidth: 1200,
    margin: '0 auto',
    width: '100%',
  },
}
