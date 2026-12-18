export type ClientLogo = {
  id: string
  src: string
  name: string
  /** Card surface: dark teal (white/gold marks) or white (color marks) */
  tone: 'light' | 'dark'
}

/**
 * Client marks extracted from the Canva brochure design (page 13,
 * "SELECTED CLIENTS & PROJECTS"), each cropped from its own element
 * with a transparent background — in brochure reading order.
 */
export const clientLogos: ClientLogo[] = [
  // Brochure top row — color marks on light cards
  { id: 'ministry-energy', src: 'assets/clients/ministry-energy-minerals.png', name: 'Ministry of Energy and Minerals', tone: 'light' },
  { id: 'ministry-housing', src: 'assets/clients/ministry-housing.png', name: 'Ministry of Housing and Urban Planning', tone: 'light' },
  { id: 'al-ahly-sabbour', src: 'assets/clients/al-ahly-sabbour.png', name: 'Al Ahly Sabbour Developments', tone: 'light' },
  { id: 'arab-iron-steel', src: 'assets/clients/arab-iron-steel.png', name: 'Arab Iron and Steel Union', tone: 'light' },
  { id: 'ara-petroleum', src: 'assets/clients/ara-petroleum.png', name: 'ARA Petroleum', tone: 'light' },
  { id: 'bmw-group', src: 'assets/clients/bmw-group.png', name: 'BMW Group', tone: 'light' },
  { id: 'alraneem', src: 'assets/clients/alraneem.png', name: 'AlRaneem International Private School', tone: 'light' },

  // Brochure dark band — white/gold marks on dark teal cards
  { id: 'doubletree-hilton', src: 'assets/clients/doubletree-hilton.png', name: 'DoubleTree by Hilton', tone: 'dark' },
  { id: 'takhzeen', src: 'assets/clients/takhzeen.png', name: 'Takhzeen', tone: 'dark' },
  { id: 'omran', src: 'assets/clients/omran.png', name: 'Omran', tone: 'dark' },
  { id: 'sultan-haitham', src: 'assets/clients/sultan-haitham.png', name: 'Sultan Haitham City', tone: 'dark' },
  { id: 'green-hydrogen', src: 'assets/clients/green-hydrogen-oman.png', name: 'Green Hydrogen Summit Oman', tone: 'dark' },
  { id: 'sharmax', src: 'assets/clients/sharmax.png', name: 'Sharmax', tone: 'dark' },
  { id: 'otaxi', src: 'assets/clients/otaxi.png', name: 'Otaxi', tone: 'dark' },
]
