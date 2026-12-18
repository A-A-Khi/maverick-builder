/** Controllable visual elements extracted from عناصر/*.svg */
export const brandElements = {
  heroStrip: 'assets/elements/hero-strip-photos.png',
  heroStripSvg: 'assets/elements/hero-strip.svg',
  aboutVest: 'assets/elements/about-vest.png',
  aboutVestSvg: 'assets/elements/about-vest.svg',
  interiorFurniture: 'assets/elements/interior-furniture.png',
  interiorFurnitureSvg: 'assets/elements/interior-furniture.svg',
  interiorLounge: 'assets/elements/interior-lounge.png',
  fitoutKitchen: 'assets/elements/fitout-kitchen.jpg',
  livingRoom: 'assets/elements/living-room.jpg',
  diningRoom: 'assets/elements/dining-room.jpg',
  exhibitionBooth: 'assets/elements/exhibition-booth.png',
  exhibitionBoothSvg: 'assets/elements/exhibition-booth.svg',
  clientsSheetSvg: 'assets/elements/clients-sheet.svg',
} as const

export type ServiceVisualId =
  | 'interior'
  | 'fitout'
  | 'exhibition'
  | 'events'
  | 'renovation'

export const serviceVisuals: Record<
  ServiceVisualId,
  { media: string; kind: 'cutout' | 'photo' }
> = {
  interior: { media: brandElements.interiorFurniture, kind: 'cutout' },
  fitout: { media: brandElements.fitoutKitchen, kind: 'photo' },
  exhibition: { media: brandElements.exhibitionBooth, kind: 'cutout' },
  events: { media: brandElements.diningRoom, kind: 'photo' },
  renovation: { media: brandElements.livingRoom, kind: 'photo' },
}
