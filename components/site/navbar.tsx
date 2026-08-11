'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion } from 'motion/react'
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Logo } from '@/components/site/logo'
import { ThemeToggle } from '@/components/site/theme-toggle'
import { CartDrawer } from '@/components/site/cart-drawer'
import { SearchDialog } from '@/components/site/search-dialog'
import { useStore } from '@/lib/store'

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact' },
]

export function Navbar() {
  const pathname = usePathname()
  const { cartCount, wishlist } = useStore()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMobileOpen(false), [pathname])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled
            ? 'glass border-b border-border py-2'
            : 'border-b border-transparent py-3',
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Logo />

          <nav className="hidden items-center gap-9 md:flex" aria-label="Primary">
            {links.map((link) => {
              const active = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'group relative text-sm font-light tracking-wide transition-colors',
                    active
                      ? 'text-gold'
                      : 'text-foreground/80 hover:text-foreground',
                  )}
                >
                  {link.label}
                  <span
                    className={cn(
                      'absolute -bottom-1 left-0 h-px bg-gold transition-all duration-300',
                      active ? 'w-full' : 'w-0 group-hover:w-full',
                    )}
                  />
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex size-9 items-center justify-center rounded-full text-foreground transition-colors hover:text-gold"
              aria-label="Search"
            >
              <Search className="size-5" />
            </button>

            <ThemeToggle className="hidden sm:flex" />

            <Link
              href="/services"
              className="relative hidden size-9 items-center justify-center rounded-full text-foreground transition-colors hover:text-gold sm:flex"
              aria-label={`Wishlist, ${wishlist.length} items`}
            >
              <Heart className="size-5" />
              {wishlist.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-gold text-[0.6rem] font-medium text-gold-foreground">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative flex size-9 items-center justify-center rounded-full text-foreground transition-colors hover:text-gold"
              aria-label={`Open cart, ${cartCount} items`}
            >
              <ShoppingBag className="size-5" />
              {cartCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex size-4 items-center justify-center rounded-full bg-gold text-[0.6rem] font-medium text-gold-foreground">
                  {cartCount}
                </span>
              )}
            </button>

            <Button
              render={<Link href="/services" />}
              size="lg"
              className="ml-1 hidden md:inline-flex"
            >
              Shop Now
            </Button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="flex size-9 items-center justify-center rounded-full text-foreground transition-colors hover:text-gold md:hidden"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="glass overflow-hidden border-t border-border md:hidden"
              aria-label="Mobile"
            >
              <div className="flex flex-col gap-1 px-4 py-4 sm:px-6">
                {links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'rounded-lg px-3 py-3 text-base transition-colors',
                      pathname === link.href
                        ? 'bg-muted text-gold'
                        : 'text-foreground hover:bg-muted',
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="mt-2 flex items-center gap-2">
                  <Button
                    render={<Link href="/services" />}
                    size="lg"
                    className="flex-1"
                  >
                    Shop Now
                  </Button>
                  <ThemeToggle />
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  )
}
