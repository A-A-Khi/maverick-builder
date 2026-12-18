import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { asset } from '../lib/asset'

const links = [
  { to: '/', key: 'home' as const },
  { to: '/about', key: 'about' as const },
  { to: '/services', key: 'services' as const },
  { to: '/projects', key: 'projects' as const },
  { to: '/contact', key: 'contact' as const },
]

export function Header() {
  const { t, locale, toggleLocale } = useLanguage()
  const { pathname } = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [locale, pathname])

  useEffect(() => {
    document.body.classList.toggle('nav-open', open)
    return () => document.body.classList.remove('nav-open')
  }, [open])

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-menu-open' : ''}`}>
      <div className="container header-inner">
        <Link to="/" className="brand-link" aria-label={t.meta.siteName}>
          <img
            src={asset('assets/logo/maverick-logo.svg')}
            alt={t.meta.siteName}
            className="brand-logo"
          />
          {locale === 'ar' ? (
            <span className="brand-ar">{t.meta.siteName}</span>
          ) : null}
        </Link>

        <nav className="nav-desktop" aria-label="Primary">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `nav-link${isActive ? ' is-active' : ''}`
              }
            >
              {t.nav[link.key]}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="lang-toggle"
            onClick={toggleLocale}
            aria-label={locale === 'en' ? 'Switch to Arabic' : 'التبديل إلى الإنجليزية'}
          >
            {locale === 'en' ? 'AR' : 'EN'}
          </button>
          <Link to="/contact" className="btn btn-primary header-cta">
            {t.nav.cta}
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
          </button>
        </div>
      </div>

      <nav className={`nav-mobile${open ? ' is-open' : ''}`} aria-label="Mobile">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) =>
              `nav-link${isActive ? ' is-active' : ''}`
            }
            onClick={() => setOpen(false)}
          >
            {t.nav[link.key]}
          </NavLink>
        ))}
        <Link
          to="/contact"
          className="btn btn-primary"
          onClick={() => setOpen(false)}
        >
          {t.nav.cta}
        </Link>
      </nav>
    </header>
  )
}
