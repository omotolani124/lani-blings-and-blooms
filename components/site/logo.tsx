import Link from 'next/link'
import { cn } from '@/lib/utils'

export function Logo({
  className,
  compact = false,
}: {
  className?: string
  compact?: boolean
}) {
  return (
    <Link
      href="/"
      className={cn('group inline-flex items-center gap-2.5', className)}
      aria-label="Lani Blings & Blooms — home"
    >
      <span className="flex size-9 items-center justify-center rounded-full border border-gold/60 bg-gold/10 font-serif text-lg font-semibold text-gold transition-colors group-hover:bg-gold group-hover:text-gold-foreground">
        L
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-serif text-base font-semibold tracking-wide text-foreground">
            Lani Blings <span className="text-gold">&amp;</span> Blooms
          </span>
          <span className="mt-1 text-[0.6rem] font-light uppercase tracking-luxe text-muted-foreground">
            Jewelry &middot; Fragrance
          </span>
        </span>
      )}
    </Link>
  )
}
