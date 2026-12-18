import { Link } from 'react-router-dom'
import { ClientsGrid } from '../components/ClientsGrid'
import { Reveal } from '../components/Reveal'
import { brandElements } from '../data/elements'
import { useLanguage } from '../i18n/LanguageContext'
import { asset } from '../lib/asset'

type Tile = {
  src: string
  cutout: boolean
  label: { en: string; ar: string }
}

const tiles: Tile[] = [
  {
    src: brandElements.interiorFurniture,
    cutout: true,
    label: { en: 'Interior Design', ar: 'تصميم داخلي' },
  },
  {
    src: brandElements.fitoutKitchen,
    cutout: false,
    label: { en: 'Fit-Out Solutions', ar: 'التشطيب والتجهيز' },
  },
  {
    src: brandElements.livingRoom,
    cutout: false,
    label: { en: 'Living Spaces', ar: 'مساحات معيشة' },
  },
  {
    src: brandElements.exhibitionBooth,
    cutout: true,
    label: { en: 'Exhibitions & Booths', ar: 'المعارض والأجنحة' },
  },
  {
    src: brandElements.diningRoom,
    cutout: false,
    label: { en: 'Dining Spaces', ar: 'مساحات طعام' },
  },
  {
    src: brandElements.interiorLounge,
    cutout: false,
    label: { en: 'Reception & Lobbies', ar: 'الاستقبال والبهو' },
  },
]

const featureTile: Tile = {
  src: brandElements.aboutVest,
  cutout: true,
  label: { en: 'Our On-Site Team', ar: 'فريق التنفيذ بالموقع' },
}

function GalleryTile({ tile, label }: { tile: Tile; label: string }) {
  return (
    <figure className={`gallery-tile${tile.cutout ? ' gallery-tile--cutout' : ''}`}>
      <img src={asset(tile.src)} alt={label} loading="lazy" />
      <figcaption>{label}</figcaption>
    </figure>
  )
}

export function Projects() {
  const { t, locale } = useLanguage()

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
            {tiles.map((tile, index) => (
              <Reveal
                key={tile.src}
                as="article"
                className="gallery-item"
                delay={((index % 3) + 1) as 1 | 2 | 3}
              >
                <GalleryTile tile={tile} label={tile.label[locale]} />
              </Reveal>
            ))}
          </div>
          <Reveal as="article" className="gallery-feature">
            <GalleryTile tile={featureTile} label={featureTile.label[locale]} />
          </Reveal>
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
