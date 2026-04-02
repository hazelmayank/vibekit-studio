import { useState } from 'react'

const fieldClass =
  'w-full rounded-[var(--vk-radius-sm)] border bg-[var(--vk-surface)] px-3 py-2.5 text-[var(--vk-text)] transition-shadow duration-200 focus:outline-none focus:ring-2'

export function ContactSectionPreview({
  contact,
  disabled = false,
  disabledMessage = 'Publish your page to enable this form.',
  onSubmit,
}) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    if (disabled || !onSubmit) return
    setStatus('loading')
    setError('')
    try {
      await onSubmit({ name, email, message })
      setStatus('success')
      setName('')
      setEmail('')
      setMessage('')
    } catch (err) {
      setStatus('error')
      setError(err.message || 'Something went wrong.')
    }
  }

  return (
    <section
      className="px-5 py-14 @sm:px-8 @sm:py-16 @lg:py-20"
      style={{ background: 'var(--vk-surface)' }}
    >
      <div className="mx-auto max-w-xl">
        <h2
          className="text-center text-2xl sm:text-3xl"
          style={{
            fontFamily: 'var(--vk-font-heading)',
            fontWeight: 'var(--vk-heading-weight)',
            color: 'var(--vk-text)',
          }}
        >
          {contact?.heading || 'Contact'}
        </h2>
        <p
          className="mx-auto mt-3 max-w-md text-center text-pretty"
          style={{
            fontFamily: 'var(--vk-font-body)',
            fontSize: 'var(--vk-body-size)',
            color: 'var(--vk-muted)',
          }}
        >
          {contact?.subtext || ''}
        </p>

        {disabled ? (
          <p
            className="mt-6 rounded-[var(--vk-radius)] border px-4 py-3 text-center text-sm"
            style={{
              fontFamily: 'var(--vk-font-body)',
              borderColor: 'var(--vk-border)',
              borderWidth: 'var(--vk-border-width)',
              borderStyle: 'var(--vk-border-style)',
              color: 'var(--vk-muted)',
              background: 'var(--vk-bg)',
            }}
          >
            {disabledMessage}
          </p>
        ) : null}

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div>
            <label
              className="mb-1.5 block text-sm"
              style={{ fontFamily: 'var(--vk-font-body)', color: 'var(--vk-muted)' }}
              htmlFor="vk-contact-name"
            >
              Name
            </label>
            <input
              id="vk-contact-name"
              name="name"
              required
              disabled={disabled || status === 'loading'}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={fieldClass}
              style={{
                borderColor: 'var(--vk-border)',
                borderWidth: 'var(--vk-border-width)',
                borderStyle: 'var(--vk-border-style)',
                fontFamily: 'var(--vk-font-body)',
                boxShadow: 'var(--vk-shadow)',
              }}
            />
          </div>
          <div>
            <label
              className="mb-1.5 block text-sm"
              style={{ fontFamily: 'var(--vk-font-body)', color: 'var(--vk-muted)' }}
              htmlFor="vk-contact-email"
            >
              Email
            </label>
            <input
              id="vk-contact-email"
              name="email"
              type="email"
              required
              disabled={disabled || status === 'loading'}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={fieldClass}
              style={{
                borderColor: 'var(--vk-border)',
                borderWidth: 'var(--vk-border-width)',
                borderStyle: 'var(--vk-border-style)',
                fontFamily: 'var(--vk-font-body)',
                boxShadow: 'var(--vk-shadow)',
              }}
            />
          </div>
          <div>
            <label
              className="mb-1.5 block text-sm"
              style={{ fontFamily: 'var(--vk-font-body)', color: 'var(--vk-muted)' }}
              htmlFor="vk-contact-message"
            >
              Message
            </label>
            <textarea
              id="vk-contact-message"
              name="message"
              required
              rows={4}
              disabled={disabled || status === 'loading'}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className={fieldClass + ' min-h-[120px] resize-y'}
              style={{
                borderColor: 'var(--vk-border)',
                borderWidth: 'var(--vk-border-width)',
                borderStyle: 'var(--vk-border-style)',
                fontFamily: 'var(--vk-font-body)',
                boxShadow: 'var(--vk-shadow)',
              }}
            />
          </div>

          {status === 'success' ? (
            <p
              className="rounded-[var(--vk-radius-sm)] px-3 py-2 text-center text-sm font-medium"
              style={{
                fontFamily: 'var(--vk-font-body)',
                background: 'var(--vk-accent)',
                color: 'var(--vk-accent-contrast)',
              }}
              role="status"
            >
              Thanks — your message was sent.
            </p>
          ) : null}
          {status === 'error' && error ? (
            <p
              className="text-center text-sm text-red-600"
              style={{ fontFamily: 'var(--vk-font-body)' }}
              role="alert"
            >
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={disabled || !onSubmit || status === 'loading'}
            className="w-full transition-opacity duration-200 disabled:opacity-50"
            style={{
              fontFamily: 'var(--vk-font-body)',
              background: disabled ? 'var(--vk-muted)' : 'var(--vk-accent)',
              color: 'var(--vk-accent-contrast)',
              padding: 'var(--vk-button-pad-y) var(--vk-button-pad-x)',
              borderRadius: 'var(--vk-radius-sm)',
              border:
                'var(--vk-border-width) var(--vk-border-style) var(--vk-border)',
              boxShadow: 'var(--vk-shadow)',
              textTransform: 'var(--vk-button-transform)',
              fontWeight: 600,
            }}
          >
            {status === 'loading' ? 'Sending…' : 'Send message'}
          </button>
        </form>
      </div>
    </section>
  )
}
