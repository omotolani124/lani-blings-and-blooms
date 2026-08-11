'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { Heart, Plus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useStore } from '@/lib/store'
import { formatNaira, type Product } from '@/lib/products'

export function ProductCard({
  product,
  index = 0,
}: {
  product: Product
  index?: number
}) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore()
  const wishlisted = isWishlisted(product.id)

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        <Image
          src={product.image || '/placeholder.svg'}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <button
          type="button"
          onClick={() => toggleWishlist(product)}
          className={cn(
            'absolute right-3 top-3 flex size-9 items-center justify-center rounded-full backdrop-blur transition-all',
            wishlisted
              ? 'bg-gold text-gold-foreground'
              : 'bg-background/70 text-foreground hover:text-gold',
          )}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={wishlisted}
        >
          <Heart className={cn('size-4', wishlisted && 'fill-current')} />
        </button>

        <span className="absolute left-3 top-3 rounded-full bg-background/70 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-wider text-foreground backdrop-blur">
          {product.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-serif text-lg leading-snug text-card-foreground">
          {product.name}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">
          {product.description}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className="font-serif text-xl text-gold">
            {formatNaira(product.price)}
          </span>
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-transform hover:scale-105 active:scale-95"
          >
            <Plus className="size-3.5" />
            Add to Cart
          </button>
        </div>
      </div>
    </motion.article>
  )
}
