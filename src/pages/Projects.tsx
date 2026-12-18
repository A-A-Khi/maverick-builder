import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { useLanguage } from '../i18n/LanguageContext'
import { asset } from '../lib/asset'

const tiles = [
  { src: 'assets/images/gallery-1.jpg', className: 'g-wide' },
  { src: 'assets/images/gallery-2.jpg', className: 'g-mid' },
  { src: 'assets/images/gallery-3.jpg', className: 'g-mid' },
  { src: 'assets/images/interior-detail.jpg', className: 'g-tall' },
  { src: 'assets/images/gallery-4.jpg', className: 'g-mid' },
  { src: 'assets/images/gallery-5.jpg', className: 'g-mid' },
  { src: 'assets/images/service-fitout-gallery.jpg', className: 'g-wide' },
  { src: 'assets/images/service-exhibition-gallery.jpg', className: 'g-wide' },
  { src: 'assets/images/service-events-gallery.jpg', className: 'g-mid' },
  { src: 'assets/images/renovation-detail.jpg', className: 'g-tall' },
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
                <figure className={tile.className}>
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
          <Reveal>
            <div className="clients-panel">
              <img
                src={asset('assets/images/clients.jpg')}
                alt={t.projects.clientsTitle}
              />
            </div>
          </Reveal>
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
