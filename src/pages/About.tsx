import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { brandElements } from '../data/elements'
import { useLanguage } from '../i18n/LanguageContext'
import { asset } from '../lib/asset'

export function About() {
  const { t } = useLanguage()

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">{t.about.eyebrow}</p>
          <h1>{t.about.title}</h1>
          <p className="lead">{t.about.lead}</p>
        </div>
      </section>

      <section className="section">
        <div className="container split">
          <Reveal>
            <div className="element-stage">
              <img
                src={asset(brandElements.aboutVest)}
                alt={t.about.slogan}
              />
            </div>
          </Reveal>
          <Reveal delay={1}>
            <div>
              <p className="eyebrow">{t.meta.siteName}</p>
              <h2
                style={{
                  fontSize: 'clamp(1.8rem, 3vw, 2.6rem)',
                  marginBottom: '1rem',
                }}
              >
                {t.meta.tagline}
              </h2>
              <p className="lead" style={{ marginBottom: '1rem' }}>
                {t.about.body}
              </p>
              <div className="slogan-banner">{t.about.slogan}</div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-tight" style={{ paddingTop: 0 }}>
        <div className="container split">
          <Reveal>
            <div>
              <p className="eyebrow">{t.about.coverageTitle}</p>
              <h2
                style={{
                  fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
                  marginBottom: '1rem',
                }}
              >
                {t.about.coverageTitle}
              </h2>
              <p className="lead" style={{ marginBottom: '1.5rem' }}>
                {t.about.coverageBody}
              </p>
              <Link to="/contact" className="btn btn-primary">
                {t.nav.cta}
              </Link>
            </div>
          </Reveal>
          <Reveal delay={1}>
            <div className="element-stage element-stage--cream element-stage--photo">
              <img
                src={asset(brandElements.interiorLounge)}
                alt={t.about.coverageTitle}
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">{t.home.whyEyebrow}</p>
            <h2>{t.home.whyTitle}</h2>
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
    </>
  )
}
