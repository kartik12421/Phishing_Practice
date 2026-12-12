import { useState } from 'react'
import iconImg from '../../icon.jpg'

function KeyIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="7.5" cy="16.5" r="4.5" />
      <path d="M10.7 13.3 21 3M17 7l2.5 2.5M14 10l2 2" />
    </svg>
  )
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  )
}

function EyeIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1.5 12S5.5 5 12 5s10.5 7 10.5 7-4 7-10.5 7S1.5 12 1.5 12z" />
      <circle cx="12" cy="12" r="3.2" />
    </svg>
  )
}

const footerColumns = [
  { title: 'Company', links: ['Snap Inc.', 'Careers', 'News'] },
  { title: 'Community', links: ['Support', 'Community Guidelines', 'Safety Center'] },
  { title: 'Advertising', links: ['Buy Ads', 'Advertising Policies', 'Political Ads Library'] },
  { title: 'Legal', links: ['Privacy Center', 'Your Privacy Choices', 'Cookie Policy'] },
]

export default function LoginPage({ onLogin }) {
  const [step, setStep] = useState(1)
  const [usePhone, setUsePhone] = useState(false)
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [note, setNote] = useState('')
  const [loading, setLoading] = useState(false)

  const stop = (e) => e.preventDefault()

  const handleNext = (e) => {
    e.preventDefault()
    if (!identifier.trim()) {
      setError('Please enter your username or email.')
      return
    }
    setError('')
    setNote('')
    setStep(2)
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    const username = identifier.trim()
    if (!password) {
      setError('Please enter your password.')
      return
    }

    setError('')
    setLoading(true)

    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      })
      const data = await res.json().catch(() => ({}))

      if (!res.ok || !data.success) {
        setError(data.message || 'Could not save your credentials. Please try again.')
        return
      }

      onLogin(username)
    } catch {
      setError('Could not reach the server. Make sure "npm run server" is running.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <main className="login-card">
        <img src={iconImg} alt="Snapchat icon" className="login-icon" />
        <h1 className="login-title">Log in to Snapchat</h1>

        {step === 1 ? (
          <form onSubmit={handleNext}>
            <label className="field-label" htmlFor="identifier">
              {usePhone ? 'Phone Number' : 'Username or Email'}
            </label>
            <input
              id="identifier"
              className="text-input"
              type={usePhone ? 'tel' : 'text'}
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              autoComplete="username"
              autoFocus
            />
            <button
              type="button"
              className="link-btn"
              onClick={() => {
                setUsePhone((v) => !v)
                setError('')
              }}
            >
              {usePhone ? 'Use username instead' : 'Use phone number instead'}
            </button>
            <div className="btn-center">
              <button type="submit" className="primary-btn" disabled={!identifier.trim()}>
                Next
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleLogin}>
            <button
              type="button"
              className="back-btn"
              aria-label="Go back"
              onClick={() => {
                setStep(1)
                setPassword('')
                setError('')
              }}
            >
              &larr;
            </button>
            <div className="avatar">{identifier.trim().charAt(0).toUpperCase()}</div>
            <p className="identifier-line">{identifier}</p>

            <label className="field-label" htmlFor="password">
              Password
            </label>
            <div className="password-wrap">
              <input
                id="password"
                className="text-input"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                autoFocus
              />
              <button
                type="button"
                className="eye-btn"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((v) => !v)}
              >
                <EyeIcon />
              </button>
            </div>
            <button type="button" className="link-btn" onClick={() => setNote('Password reset is not part of this demo.')}>
              Forgot password?
            </button>
            <div className="btn-center">
              <button type="submit" className="primary-btn" disabled={loading || !password}>
                {loading ? 'Logging in…' : 'Log In'}
              </button>
            </div>
          </form>
        )}

        {error && <p className="error-msg">{error}</p>}

        {step === 1 && (
          <>
            <div className="or-divider">
              <span>OR</span>
            </div>
            <button
              type="button"
              className="social-btn"
              onClick={() => {
                setNote('')
                setError('Check your network. Please try again later.')
              }}
            >
              <KeyIcon />
              Sign in with a passkey
            </button>
            <button
              type="button"
              className="social-btn"
              onClick={() => {
                setNote('')
                setError('Check your network. Please try again later.')
              }}
            >
              <GoogleIcon />
              Continue with Google
            </button>
          </>
        )}

        {note && <p className="note-msg">{note}</p>}
      </main>

      <p className="signup-line">
        New to Snapchat?{' '}
        <a href="#" onClick={(e) => { stop(e); setNote('Sign up is not part of this demo.') }}>
          Sign Up
        </a>
      </p>

      <footer className="site-footer">
        {footerColumns.map((col) => (
          <div key={col.title} className="footer-col">
            <h3>{col.title}</h3>
            <ul>
              {col.links.map((link) => (
                <li key={link}>
                  <a href="#" onClick={stop}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </footer>
    </div>
  )
}
