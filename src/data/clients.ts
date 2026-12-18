export type ClientLogo = {
  id: string
  src: string
  name: string
  /** Card surface: dark teal (white logos) or cream (color logos) */
  tone: 'light' | 'dark'
}

/**
 * Controllable client marks from عناصر/8.svg
 * Dark row ≈ brochure dark band; light row ≈ cream band.
 */
export const clientLogos: ClientLogo[] = [
  // Dark band — white marks
  { id: 'bmw', src: 'assets/clients/logo-01.png', name: 'BMW Group', tone: 'dark' },
  { id: 'alraneem-w', src: 'assets/clients/logo-02.png', name: 'AlRaneem International Private School', tone: 'dark' },
  { id: 'ghso', src: 'assets/clients/logo-04.png', name: 'Green Hydrogen Summit Oman', tone: 'dark' },
  { id: 'housing-w', src: 'assets/clients/logo-06.png', name: 'Ministry of Housing and Urban Planning', tone: 'dark' },
  { id: 'energy', src: 'assets/clients/logo-07.png', name: 'Ministry of Energy and Minerals', tone: 'dark' },
  { id: 'doubletree-w', src: 'assets/clients/logo-08.png', name: 'DoubleTree by Hilton', tone: 'dark' },
  { id: 'omran', src: 'assets/clients/logo-09.png', name: 'Omran', tone: 'dark' },
  { id: 'otaxi', src: 'assets/clients/logo-10.png', name: 'Otaxi', tone: 'dark' },
  { id: 'pdo', src: 'assets/clients/logo-11.png', name: 'Petroleum Development Oman', tone: 'dark' },
  { id: 'ara', src: 'assets/clients/logo-12.png', name: 'ARA Petroleum', tone: 'dark' },
  { id: 'takhzeen', src: 'assets/clients/logo-23.png', name: 'Takhzeen', tone: 'dark' },

  // Light band — color marks
  { id: 'alraneem', src: 'assets/clients/logo-14.png', name: 'AlRaneem International Private School', tone: 'light' },
  { id: 'sabbour', src: 'assets/clients/logo-15.png', name: 'Al Ahly Sabbour Developments', tone: 'light' },
  { id: 'housing', src: 'assets/clients/logo-18.png', name: 'Ministry of Housing and Urban Planning', tone: 'light' },
  { id: 'sharmax', src: 'assets/clients/logo-19.png', name: 'Sharmax', tone: 'light' },
  { id: 'haitham', src: 'assets/clients/logo-20.png', name: 'Sultan Haitham City', tone: 'light' },
  { id: 'iron', src: 'assets/clients/logo-21.png', name: 'Oman Iron and Steel', tone: 'light' },
  { id: 'partner', src: 'assets/clients/logo-24.png', name: 'Partner', tone: 'light' },
]
