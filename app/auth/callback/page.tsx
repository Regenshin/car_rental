'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { createClient, isSupabaseConfigured } from '@/lib/supabase/client'

export default function AuthCallbackPage() {
  const callbackStarted = useRef(false)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    if (callbackStarted.current) return
    callbackStarted.current = true

    let isActive = true

    const completeSignIn = async () => {
      if (!isSupabaseConfigured()) {
        if (isActive) setHasError(true)
        return
      }

      const code = new URLSearchParams(window.location.search).get('code')
      if (!code) {
        window.location.replace('/')
        return
      }

      const { error } = await createClient().auth.exchangeCodeForSession(code)
      if (error) {
        if (isActive) setHasError(true)
        return
      }

      window.location.replace('/')
    }

    void completeSignIn().catch(() => {
      if (isActive) setHasError(true)
    })

    return () => {
      isActive = false
    }
  }, [])

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
      {hasError ? (
        <>
          <p>Sign-in is unavailable in demo mode. Configure Supabase to enable accounts.</p>
          <Link className="button-primary" href="/">
            Return home
          </Link>
        </>
      ) : (
        <p>Completing sign-in...</p>
      )}
    </main>
  )
}
