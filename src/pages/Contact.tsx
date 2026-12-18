import { useState, type FormEvent } from 'react'
import { Reveal } from '../components/Reveal'
import { useLanguage } from '../i18n/LanguageContext'

export function Contact() {
  const { t } = useLanguage()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    const subject = encodeURIComponent(`Project inquiry — ${name || 'Maverick Builder'}`)
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        '',
        message,
      ].join('\n'),
    )
    window.location.href = `mailto:team@maverick-builder.com?subject=${subject}&body=${body}`
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">{t.contact.eyebrow}</p>
          <h1>{t.contact.title}</h1>
          <p className="lead">{t.contact.lead}</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <Reveal>
            <div className="contact-card">
              <h3>{t.contact.locationTitle}</h3>
              <p className="lead" style={{ marginBottom: '1.5rem' }}>
                {t.contact.locationBody}
              </p>
              <ul className="contact-list">
                <li>
                  <span>{t.contact.phoneLabel}</span>
                  <a href="tel:+96893600294">+968 93 600 294</a>
                </li>
                <li>
                  <span>{t.contact.emailLabel}</span>
                  <a href="mailto:team@maverick-builder.com">
                    team@maverick-builder.com
                  </a>
                </li>
                <li>
                  <span>{t.contact.webLabel}</span>
                  <a
                    href="https://www.maverickbuilder.com"
                    target="_blank"
                    rel="noreferrer"
                  >
                    www.maverickbuilder.com
                  </a>
                </li>
              </ul>
              <p className="form-note">{t.footer.servicesLine}</p>
            </div>
          </Reveal>

          <Reveal delay={1}>
            <div className="contact-card">
              <h3>{t.nav.cta}</h3>
              <form className="contact-form" onSubmit={onSubmit}>
                <label>
                  {t.contact.formName}
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    autoComplete="name"
                  />
                </label>
                <label>
                  {t.contact.formEmail}
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                  />
                </label>
                <label>
                  {t.contact.formPhone}
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    autoComplete="tel"
                  />
                </label>
                <label>
                  {t.contact.formMessage}
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                </label>
                <button type="submit" className="btn btn-primary">
                  {t.contact.formSubmit}
                </button>
                <p className="form-note">{t.contact.formNote}</p>
              </form>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
