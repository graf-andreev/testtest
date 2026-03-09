'use client'

import Link from 'next/link'
import { useAuth } from '@/hooks/useAuth'
import styles from './Header.module.scss'

export function Header() {
  const { user, logout, isAuthenticated } = useAuth()

  return (
    <header className={styles.header}>
      <div className={styles.topBar}>
        <span className={styles.contact}>+021-95-51-84</span>
        <span className={styles.contact}>shop@abelohost.com</span>
        <span className={styles.contact}>1734 Stonecoal Road</span>
        <div className={styles.auth}>
          {isAuthenticated && user ? (
            <>
              <span className={styles.userName}>
                {user.firstName} {user.lastName}
              </span>
              <button type="button" className={styles.logout} onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <Link href="/login" className={styles.loginLink}>
              Login
            </Link>
          )}
        </div>
      </div>
      <div className={styles.mainHeader}>
        <Link href="/" className={styles.logo}>
          Abelohost Shop.
        </Link>
      </div>
      <nav className={styles.nav}>
        <Link href="/">Home</Link>
        <Link href="/">Hot Deals</Link>
        <Link href="/">Categories</Link>
        <Link href="/">Laptops</Link>
        <Link href="/">Smartphones</Link>
        <Link href="/">Cameras</Link>
        <Link href="/">Accessories</Link>
      </nav>
    </header>
  )
}
