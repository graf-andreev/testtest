'use client'

import { useCallback, useEffect, useState } from 'react'
import api from '@/lib/axios'
import { useProductsStore } from '@/store/productsStore'
import type { ProductsResponse } from '@/types/api'

export function useProducts() {
  const { products, setProducts } = useProductsStore()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const { data } = await api.get<ProductsResponse>('/products', { params: { limit: 12 } })
      setProducts(data.products)
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load products')
    } finally {
      setLoading(false)
    }
  }, [setProducts])

  useEffect(() => {
    if (products.length === 0) {
      fetchProducts()
    }
  }, [products.length, fetchProducts])

  return { products, loading, error, refetch: fetchProducts }
}
