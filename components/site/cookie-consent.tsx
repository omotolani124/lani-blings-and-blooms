'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Cookie } from 'lucide-react'
import { Button } from '@/components/ui/button'

const STORAGE_KEY = 'lani-cookie-consent'

export function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) {
        const t = setTimeout(() => setVisible(true), 1200)
        return () => clearTimeout(t)
      }
    } catch {
      // ignore storage errors
    }
  }, [])

  const dismiss = (value: 'accepted' | 'declined') => {
    try {
      localStorage.setItem(STORAGE_KEY, value)
    } catch {
      // ignore
    }
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="glass fixed bottom-4 left-1/2 z-[75] w-[min(34rem,calc(100vw-2rem))] -translate-x-1/2 rounded-2xl border border-gold/40 p-5 shadow-xl"
          role="dialog"
          aria-label="Cookie consent"
        >
          <div className="flex items-start gap-4">
            <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
              <Cookie className="size-5" />
            </span>
            <div className="flex-1">
              <p className="text-sm leading-relaxed text-foreground">
                We use cookies to enhance your browsing experience and analyse
                our traffic. By continuing, you agree to our use of cookies.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button size="lg" onClick={() => dismiss('accepted')}>
                  Accept all
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => dismiss('declined')}
                >
                  Decline
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
