import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { ClientsGrid } from '../components/ClientsGrid'
import { Reveal } from '../components/Reveal'
import { brandElements, serviceVisuals } from '../data/elements'
import { useLanguage } from '../i18n/LanguageContext'
import { asset } from '../lib/asset'

export function Home() {
  const { t, locale } = useLanguage()
  const previewServices = t.services.items.slice(0, 3)

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <p className="eyebrow" style={{ color: 'var(--mb-orange)' }}>
              Oman · GCC
            </p>
            <h1 className="hero-brand">
              {locale === 'ar' ? (
                t.home.heroBrand
              ) : (
                <>
                  Maverick
                  <span>Builder</span>
                </>
              )}
            </h1>
          </div>
          <div className="hero-copy">
            <h2 className="hero-title">{t.home.heroTitle}</h2>
            <p className="hero-subtitle">{t.home.heroSubtitle}</p>
            <div className="hero-actions">
              <Link to="/services" className="btn btn-primary">
                {t.home.heroCta}
              </Link>
              <Link to="/projects" className="btn btn-secondary">
                {t.home.heroSecondary}
              </Link>
            </div>
          </div>
        </div>

        <div className="container-wide hero-ribbon">
          <div className="hero-ribbon-copy">
            <p>
              <strong>{locale === 'ar' ? 'نبني المساحات.' : 'Building Spaces.'}</strong>{' '}
              <span>{locale === 'ar' ? 'نصنع التجارب.' : 'Creating Experiences.'}</span>
            </p>
          </div>
          <div className="hero-ribbon-media">
            <img
              src={asset(brandElements.heroStrip)}
              alt=""
              className="hero-ribbon-img"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">{t.home.servicesEyebrow}</p>
            <h2>{t.home.servicesTitle}</h2>
            <p className="lead" style={{ marginTop: '1rem' }}>
              {t.home.servicesLead}
            </p>
          </Reveal>

          <div className="service-grid home-services">
            {previewServices.map((item, index) => {
              const visual = serviceVisuals[item.id as keyof typeof serviceVisuals]
              return (
                <Reveal key={item.id} delay={(index + 1) as 1 | 2 | 3}>
                  <article className="service-card service-card--media">
                    <div
                      className={`service-card-media${
                        visual.kind === 'cutout' ? ' is-cutout' : ''
                      }`}
                    >
                      <img src={asset(visual.media)} alt="" />
                    </div>
                    <div className="index">0{index + 1}</div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                </Reveal>
              )
            })}
          </div>

          <Reveal>
            <div className="hero-actions" style={{ marginTop: '2rem' }}>
              <Link to="/services" className="btn btn-dark">
                {t.nav.services}
              </Link>
              <Link to="/about" className="btn btn-ghost">
                {t.nav.about}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">{t.home.whyEyebrow}</p>
            <h2>{t.home.whyTitle}</h2>
            <p className="lead" style={{ marginTop: '1rem' }}>
              {t.home.whyLead}
            </p>
          </Reveal>
          <div className="why-grid">
            {t.why.items.map((item, i) => (
              <Reveal key={item.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <article className="why-item">
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">{t.home.clientsEyebrow}</p>
            <h2>{t.home.clientsTitle}</h2>
            <p className="lead" style={{ marginTop: '1rem' }}>
              {t.home.clientsLead}
            </p>
          </Reveal>
          <ClientsGrid />
        </div>
      </section>

      <section
        className="cta-band"
        style={
          {
            ['--mb-cta-image' as string]: `url(${asset(brandElements.exhibitionBooth)})`,
          } as CSSProperties
        }
      >
        <div className="container">
          <Reveal>
            <h2>{t.home.ctaTitle}</h2>
            <p className="lead" style={{ marginBottom: '1.5rem' }}>
              {t.home.ctaLead}{' '}
              <span className="accent">{t.meta.tagline}</span>
            </p>
            <Link to="/contact" className="btn btn-primary">
              {t.home.ctaAction}
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
