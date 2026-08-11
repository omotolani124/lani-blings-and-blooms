'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { products, categories } from '@/lib/products'
import { ProductCard } from '@/components/site/product-card'
import { SectionHeading } from '@/components/site/section-heading'
import { cn } from '@/lib/utils'

const filters = ['All', ...categories] as const

export function Collection() {
  const [active, setActive] = useState<(typeof filters)[number]>('All')

  const filtered =
    active === 'All'
      ? products
      : products.filter((p) => p.category === active)

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          eyebrow="The Collection"
          title="Curated For You"
          description="Explore our full range of luxury jewelry, fragrances, and gift sets."
        />

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActive(filter)}
              className={cn(
                'rounded-full border px-5 py-2 text-sm tracking-wide transition-colors',
                active === filter
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border text-muted-foreground hover:border-primary/50 hover:text-foreground',
              )}
            >
              {filter}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
