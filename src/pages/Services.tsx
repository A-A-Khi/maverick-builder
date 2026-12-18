import { Reveal } from '../components/Reveal'
import { serviceVisuals, type ServiceVisualId } from '../data/elements'
import { useLanguage } from '../i18n/LanguageContext'
import { asset } from '../lib/asset'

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
          {t.services.items.map((item, index) => {
            const visual = serviceVisuals[item.id as ServiceVisualId]
            return (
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
                  <div
                    className={`service-feature-media element-stage${
                      visual.kind === 'photo' ? ' element-stage--photo' : ''
                    }`}
                  >
                    <img src={asset(visual.media)} alt={item.title} />
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </section>
    </>
  )
}
