'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Send } from 'lucide-react'
import { InstagramIcon } from '@/components/site/instagram-icon'
import { Logo } from '@/components/site/logo'

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M16.5 3c.3 2.1 1.5 3.6 3.5 3.9v2.3c-1.2.1-2.4-.2-3.5-.8v5.9c0 3.4-2.7 5.7-5.9 5.2-2.5-.4-4.3-2.6-4.1-5.1.2-2.4 2.2-4.3 4.6-4.3.3 0 .6 0 .9.1v2.4c-.3-.1-.6-.2-.9-.2-1.2 0-2.2 1-2.2 2.2s1 2.2 2.2 2.2 2.2-1 2.2-2.2V3h2.7z" />
    </svg>
  )
}

const socials = [
  { label: 'TikTok', href: 'https://tiktok.com', Icon: TikTokIcon },
  { label: 'Instagram', href: 'https://instagram.com', Icon: InstagramIcon },
]

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
    setTimeout(() => setSubscribed(false), 3500)
  }

  return (
    <footer className="border-t border-border bg-card text-card-foreground">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Timeless jewelry, premium fragrances and elegant accessories —
              affordable luxury designed for every occasion.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-gold hover:text-gold"
                  aria-label={label}
                >
                  <Icon className="size-4" />
                </a>
              ))}
              <a
                href="https://wa.me/2349023014330"
                target="_blank"
                rel="noopener noreferrer"
                className="flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-gold hover:text-gold"
                aria-label="WhatsApp"
              >
                <Send className="size-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-lg">Quick Links</h3>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              {[
                { href: '/', label: 'Home' },
                { href: '/about', label: 'About Us' },
                { href: '/services', label: 'Services' },
                { href: '/contact', label: 'Contact' },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="transition-colors hover:text-gold"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg">Services</h3>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              {[
                'Jewelry Collection',
                'Premium Perfumes',
                'Gift Packaging',
                'Nationwide Delivery',
                'Customer Consultation',
              ].map((s) => (
                <li key={s}>
                  <Link
                    href="/services"
                    className="transition-colors hover:text-gold"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg">Newsletter</h3>
            <p className="mt-5 text-sm text-muted-foreground">
              Join our list for early access to new collections and private
              offers.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4">
              <div className="flex overflow-hidden rounded-full border border-border bg-background">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="flex-1 bg-transparent px-4 py-2.5 text-sm outline-none placeholder:text-muted-foreground"
                />
                <button
                  type="submit"
                  className="flex items-center justify-center bg-gold px-4 text-gold-foreground transition-opacity hover:opacity-90"
                  aria-label="Subscribe"
                >
                  <Send className="size-4" />
                </button>
              </div>
              {subscribed && (
                <p className="mt-2 text-xs text-gold">
                  Thank you — you&apos;re on the list.
                </p>
              )}
            </form>
            <div className="mt-5 text-sm text-muted-foreground">
              <p>Call: 09023014330</p>
              <p>Lagos, Nigeria</p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} Lani Blings &amp; Blooms. All
            rights reserved.
          </p>
          <p>Crafted with care in Lagos, Nigeria.</p>
        </div>
      </div>
    </footer>
  )
}
