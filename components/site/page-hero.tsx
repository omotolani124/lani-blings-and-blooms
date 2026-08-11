'use client'

import { motion } from 'motion/react'

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <section className="relative overflow-hidden border-b border-border pt-32 pb-14 md:pt-40 md:pb-20">
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 size-[30rem] -translate-x-1/2 rounded-full bg-gold/10 blur-3xl" />
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-3 text-xs font-medium uppercase tracking-luxe text-gold"
        >
          <span className="h-px w-6 bg-gold" />
          {eyebrow}
          <span className="h-px w-6 bg-gold" />
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 text-balance font-serif text-4xl leading-tight text-foreground sm:text-5xl md:text-6xl"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-muted-foreground"
        >
          {description}
        </motion.p>
      </div>
    </section>
  )
}
