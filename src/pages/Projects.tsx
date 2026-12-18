import { Link } from 'react-router-dom'
import { ClientsGrid } from '../components/ClientsGrid'
import { Reveal } from '../components/Reveal'
import { brandElements } from '../data/elements'
import { useLanguage } from '../i18n/LanguageContext'
import { asset } from '../lib/asset'

const tiles = [
  { src: brandElements.interiorFurniture, className: 'g-wide', cutout: true },
  { src: brandElements.fitoutKitchen, className: 'g-mid', cutout: false },
  { src: brandElements.livingRoom, className: 'g-mid', cutout: false },
  { src: brandElements.exhibitionBooth, className: 'g-tall', cutout: false },
  { src: brandElements.diningRoom, className: 'g-mid', cutout: false },
  { src: brandElements.interiorLounge, className: 'g-mid', cutout: false },
  { src: brandElements.aboutVest, className: 'g-wide', cutout: true },
]

export function Projects() {
  const { t } = useLanguage()

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <p className="eyebrow">{t.projects.eyebrow}</p>
          <h1>{t.projects.title}</h1>
          <p className="lead">{t.projects.lead}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">{t.projects.galleryTitle}</p>
            <h2>{t.projects.galleryTitle}</h2>
          </Reveal>
          <div className="gallery-grid">
            {tiles.map((tile) => (
              <Reveal key={tile.src} as="article">
                <figure
                  className={`${tile.className}${tile.cutout ? ' gallery-cutout' : ''}`}
                >
                  <img src={asset(tile.src)} alt="" />
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="section-head">
            <p className="eyebrow">{t.projects.clientsTitle}</p>
            <h2>{t.projects.clientsTitle}</h2>
            <p className="lead" style={{ marginTop: '1rem' }}>
              {t.home.clientsLead}
            </p>
          </Reveal>
          <ClientsGrid />
          <div className="hero-actions" style={{ marginTop: '2rem' }}>
            <Link to="/contact" className="btn btn-primary">
              {t.nav.cta}
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
