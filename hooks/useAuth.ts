'use client'

import { useCallback, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import api from '@/lib/axios'
import { useAuthStore } from '@/store/authStore'
import type { AuthUser, LoginResponse } from '@/types/api'

const AUTH_ME = '/auth/me'

export function useAuth() {
  const { user, setUser, logout: storeLogout } = useAuthStore()
  const router = useRouter()

  const fetchUser = useCallback(async () => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null
    if (!token) return
    try {
      const { data } = await api.get<AuthUser>(AUTH_ME)
      setUser(data)
    } catch {
      storeLogout()
    }
  }, [setUser, storeLogout])

  useEffect(() => {
    fetchUser()
  }, [fetchUser])

  const login = useCallback(
    async (username: string, password: string) => {
      const { data } = await api.post<LoginResponse>('/auth/login', {
        username,
        password,
        expiresInMins: 30,
      })
      if (typeof window !== 'undefined') {
        localStorage.setItem('accessToken', data.accessToken)
        localStorage.setItem('refreshToken', data.refreshToken)
      }
      setUser({
        id: data.id,
        username: data.username,
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        gender: data.gender,
        image: data.image,
      })
      router.push('/')
    },
    [setUser, router]
  )

  const logout = useCallback(() => {
    storeLogout()
    router.push('/login')
  }, [storeLogout, router])

  return { user, login, logout, isAuthenticated: !!user }
}
