'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { SectionHeading } from '@/components/site/section-heading'
import { ProductCard } from '@/components/site/product-card'
import { products, categories } from '@/lib/products'
import { cn } from '@/lib/utils'

const filters = ['All', ...categories]

export function FeaturedProducts() {
  const [active, setActive] = useState('All')

  const visible =
    active === 'All'
      ? products
      : products.filter((p) => p.category === active)

  return (
    <section id="collection" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <SectionHeading
        eyebrow="Featured Collection"
        title="Pieces That Define Your Style"
        description="Explore our most-loved jewelry and fragrances, curated for the moments that matter."
      />

      <div className="mt-10 flex flex-wrap justify-center gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActive(filter)}
            className={cn(
              'rounded-full border px-5 py-2 text-sm transition-all',
              active === filter
                ? 'border-gold bg-gold text-gold-foreground'
                : 'border-border text-muted-foreground hover:border-gold/50 hover:text-foreground',
            )}
          >
            {filter}
          </button>
        ))}
      </div>

      <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((product, i) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
            >
              <ProductCard product={product} index={i} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  )
}
