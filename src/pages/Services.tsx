import { Reveal } from '../components/Reveal'
import { useLanguage } from '../i18n/LanguageContext'
import { asset } from '../lib/asset'

const mediaById: Record<string, string> = {
  interior: 'assets/images/service-interior.jpg',
  fitout: 'assets/images/service-fitout-gallery.jpg',
  exhibition: 'assets/images/service-exhibition-gallery.jpg',
  events: 'assets/images/service-events-gallery.jpg',
  renovation: 'assets/images/service-renovation.jpg',
}

export function Services() {
  const { t } = useLanguage()

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">{t.services.eyebrow}</p>
          <h1>{t.services.title}</h1>
          <p className="lead">{t.services.lead}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {t.services.items.map((item, index) => (
            <Reveal key={item.id}>
              <article
                className={`service-feature${index % 2 === 1 ? ' reverse' : ''}`}
              >
                <div className="service-feature-copy">
                  <p className="eyebrow" style={{ color: 'var(--mb-orange)' }}>
                    0{index + 1}
                  </p>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <div className="service-feature-media">
                  <img src={asset(mediaById[item.id])} alt={item.title} />
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
