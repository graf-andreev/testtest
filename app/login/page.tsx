'use client'

import { useState, useCallback, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import styles from './login.module.scss'

const MIN_LENGTH = 3

export default function LoginPage() {
  const router = useRouter()
  const { login, isAuthenticated } = useAuth()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (isAuthenticated) router.replace('/')
  }, [isAuthenticated, router])

  const validate = useCallback(() => {
    const u = username.trim()
    const p = password.trim()
    if (!u || !p) {
      setError('Username and password are required')
      return false
    }
    if (u.length < MIN_LENGTH || p.length < MIN_LENGTH) {
      setError(`Username and password must be at least ${MIN_LENGTH} characters`)
      return false
    }
    return true
  }, [username, password])

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault()
      setError(null)
      if (!validate()) return
      setSubmitting(true)
      try {
        await login(username.trim(), password.trim())
      } catch (err: unknown) {
        const message = err && typeof err === 'object' && 'response' in err
          ? (err as { response?: { data?: { message?: string } } }).response?.data?.message
          : null
        setError(message || 'Login failed. Check your credentials.')
      } finally {
        setSubmitting(false)
      }
    },
    [username, password, validate, login]
  )

  return (
    <div className={styles.wrap}>
      <h1 className={styles.title}>Login</h1>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className={styles.input}
          disabled={submitting}
          autoComplete="username"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={styles.input}
          disabled={submitting}
          autoComplete="current-password"
        />
        {error && <p className={styles.error}>{error}</p>}
        <button type="submit" className={styles.button} disabled={submitting}>
          Login
        </button>
      </form>
    </div>
  )
}
