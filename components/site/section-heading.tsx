import { cn } from '@/lib/utils'
import { Reveal } from '@/components/site/reveal'

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
}: {
  eyebrow?: string
  title: string
  description?: string
  align?: 'center' | 'left'
  className?: string
}) {
  return (
    <Reveal
      className={cn(
        'flex flex-col gap-4',
        align === 'center' ? 'items-center text-center' : 'items-start',
        className,
      )}
    >
      {eyebrow && (
        <span className="flex items-center gap-3 text-xs font-medium uppercase tracking-luxe text-gold">
          <span className="h-px w-6 bg-gold" />
          {eyebrow}
          {align === 'center' && <span className="h-px w-6 bg-gold" />}
        </span>
      )}
      <h2 className="max-w-2xl text-balance font-serif text-3xl leading-tight text-foreground sm:text-4xl md:text-5xl">
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'max-w-2xl text-pretty leading-relaxed text-muted-foreground',
            align === 'center' && 'mx-auto',
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  )
}
