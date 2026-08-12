import type { Metadata } from 'next'
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { ContactForm } from '@/components/contact/contact-form'
import { PageHero } from '@/components/site/page-hero'

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact Lani Blings & Blooms for product enquiries, orders, and personalised assistance in Lagos, Nigeria.',
}

const contactMethods = [
  {
    title: 'Call or WhatsApp',
    detail: '09023014330',
    href: 'tel:+2349023014330',
    Icon: Phone,
  },
  {
    title: 'Email us',
    detail: 'adegboyegaayisat125@gmail.com',
    href: 'mailto:adegboyegaayisat125@gmail.com',
    Icon: Mail,
  },
  {
    title: 'Visit us',
    detail: 'Lagos State, Nigeria',
    href: 'https://www.google.com/maps/search/?api=1&query=Lagos%20State%2C%20Nigeria',
    Icon: MapPin,
  },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="We&apos;d Love to Hear From You"
        description="Whether you&apos;re choosing a special gift or have a question about our collection, our team is here to help."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 md:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <span className="text-xs font-medium uppercase tracking-luxe text-gold">
              Contact details
            </span>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl">
              Let&apos;s make it memorable.
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
              Reach out for product enquiries, orders, gifting ideas, or help choosing your next signature piece.
            </p>

            <div className="mt-8 space-y-4">
              {contactMethods.map(({ title, detail, href, Icon }) => (
                <a
                  key={title}
                  href={href}
                  target={title === 'Visit us' ? '_blank' : undefined}
                  rel={title === 'Visit us' ? 'noopener noreferrer' : undefined}
                  className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-gold/60"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                    <Icon className="size-5" />
                  </span>
                  <span>
                    <span className="block text-xs uppercase tracking-wide text-muted-foreground">
                      {title}
                    </span>
                    <span className="mt-1 block text-sm font-medium text-foreground group-hover:text-gold">
                      {detail}
                    </span>
                  </span>
                </a>
              ))}
            </div>

            <a
              href="https://wa.me/2349023014330"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-gold transition-opacity hover:opacity-75"
            >
              <MessageCircle className="size-4" />
              Start a WhatsApp conversation
            </a>
          </div>

          <div>
            <h2 className="font-serif text-3xl sm:text-4xl">Send a message</h2>
            <p className="mt-3 text-muted-foreground">
              Tell us how we can help and we&apos;ll respond as soon as possible.
            </p>
            <div className="mt-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
