'use client'

import Image from 'next/image'
import type { Product } from '@/types/api'
import { useAuth } from '@/hooks/useAuth'
import styles from './ProductCard.module.scss'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const { isAuthenticated } = useAuth()

  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <Image
          src={product.thumbnail}
          alt={product.title}
          width={280}
          height={280}
          className={styles.image}
        />
      </div>
      <h3 className={styles.title}>{product.title}</h3>
      <p className={styles.category}>{product.category}</p>
      <p className={styles.price}>${product.price}</p>
      {isAuthenticated && (
        <button type="button" className={styles.addToCart}>
          Add to cart
        </button>
      )}
    </article>
  )
}
