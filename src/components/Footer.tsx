import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { asset } from '../lib/asset'

export function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <img
              src={asset('assets/logo/maverick-logo-white.svg')}
              alt={t.meta.siteName}
              className="footer-logo"
            />
            <p>{t.meta.tagline}</p>
            <p style={{ marginTop: '0.85rem' }}>{t.footer.servicesLine}</p>
          </div>

          <div className="footer-col">
            <h4>{t.nav.services}</h4>
            {t.services.items.map((item) => (
              <Link key={item.id} to="/services">
                {item.title}
              </Link>
            ))}
          </div>

          <div className="footer-col">
            <h4>{t.nav.contact}</h4>
            <a href="tel:+96893600294">+968 93 600 294</a>
            <a href="mailto:team@maverick-builder.com">
              team@maverick-builder.com
            </a>
            <a
              href="https://www.maverickbuilder.com"
              target="_blank"
              rel="noreferrer"
            >
              www.maverickbuilder.com
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {year} {t.meta.siteName}. {t.footer.rights}
          </span>
          <span>Oman · GCC</span>
        </div>
      </div>
    </footer>
  )
}
