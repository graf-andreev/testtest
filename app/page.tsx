'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/hooks/useAuth'
import { useProducts } from '@/hooks/useProducts'
import { ProductCard } from '@/components/ProductCard/ProductCard'
import styles from './page.module.scss'

export default function HomePage() {
  const router = useRouter()
  const { isAuthenticated } = useAuth()
  const { products, loading, error } = useProducts()

  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null
    if (!token) {
      router.replace('/login')
    }
  }, [router])

  if (!isAuthenticated && typeof window !== 'undefined') {
    const token = localStorage.getItem('accessToken')
    if (!token) return null
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.heading}>Latest Products</h1>
      {loading && <p className={styles.status}>Loading...</p>}
      {error && <p className={styles.error}>{error}</p>}
      {!loading && !error && products.length > 0 && (
        <div className={styles.grid}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}
