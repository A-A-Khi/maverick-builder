import { clientLogos } from '../data/clients'
import { asset } from '../lib/asset'
import { Reveal } from './Reveal'

type ClientsGridProps = {
  limit?: number
}

export function ClientsGrid({ limit }: ClientsGridProps) {
  const items = limit ? clientLogos.slice(0, limit) : clientLogos

  return (
    <ul className="clients-grid">
      {items.map((logo, index) => (
        <Reveal
          key={logo.id}
          as="li"
          className={`client-logo client-logo--${logo.tone}`}
          delay={((index % 3) + 1) as 1 | 2 | 3}
        >
          <img src={asset(logo.src)} alt={logo.name} loading="lazy" />
          <span className="client-logo-name">{logo.name}</span>
        </Reveal>
      ))}
    </ul>
  )
}
