'use client'

import { AnimatePresence, motion } from 'motion/react'
import { Check, X } from 'lucide-react'
import { useStore } from '@/lib/store'

export function Toaster() {
  const { toasts, dismissToast } = useStore()

  return (
    <div className="pointer-events-none fixed bottom-24 right-4 z-[70] flex w-[min(20rem,calc(100vw-2rem))] flex-col gap-2 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 40, scale: 0.95 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="glass pointer-events-auto flex items-center gap-3 rounded-xl border border-gold/40 px-4 py-3 shadow-lg"
          >
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-gold text-gold-foreground">
              <Check className="size-3.5" />
            </span>
            <p className="flex-1 text-sm text-foreground">{toast.message}</p>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="text-muted-foreground transition-colors hover:text-foreground"
              aria-label="Dismiss notification"
            >
              <X className="size-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
