'use client'

import { useAuth } from '@/hooks/useAuth'
import styles from './Footer.module.scss'

export function Footer() {
  const { user, isAuthenticated } = useAuth()
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <span>{year}</span>
      {isAuthenticated && user && (
        <span className={styles.email}>Logged as {user.email}</span>
      )}
    </footer>
  )
}
