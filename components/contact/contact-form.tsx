'use client'

import { useState, type FormEvent } from 'react'
import { Send } from 'lucide-react'

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
    event.currentTarget.reset()
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">
          Your name
          <input
            name="name"
            required
            autoComplete="name"
            placeholder="Your name"
            className="h-12 rounded-lg border border-input bg-background px-4 text-sm font-normal outline-none transition-shadow placeholder:text-muted-foreground focus:ring-2 focus:ring-gold/40"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Email address
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className="h-12 rounded-lg border border-input bg-background px-4 text-sm font-normal outline-none transition-shadow placeholder:text-muted-foreground focus:ring-2 focus:ring-gold/40"
          />
        </label>
      </div>
      <label className="mt-5 grid gap-2 text-sm font-medium">
        Message
        <textarea
          name="message"
          required
          rows={5}
          placeholder="How can we help?"
          className="resize-y rounded-lg border border-input bg-background px-4 py-3 text-sm font-normal outline-none transition-shadow placeholder:text-muted-foreground focus:ring-2 focus:ring-gold/40"
        />
      </label>
      <button
        type="submit"
        className="mt-6 inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-gold px-6 text-sm font-medium text-gold-foreground transition-opacity hover:opacity-90"
      >
        Send message
        <Send className="size-4" />
      </button>
      {submitted && (
        <p className="mt-4 text-sm text-gold" role="status">
          Thank you. We&apos;ll get back to you soon.
        </p>
      )}
    </form>
  )
}
