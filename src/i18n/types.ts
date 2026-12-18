export type Locale = 'en' | 'ar'

export type TranslationTree = {
  meta: {
    siteName: string
    tagline: string
  }
  nav: {
    home: string
    about: string
    services: string
    projects: string
    contact: string
    cta: string
  }
  home: {
    heroBrand: string
    heroTitle: string
    heroSubtitle: string
    heroCta: string
    heroSecondary: string
    servicesEyebrow: string
    servicesTitle: string
    servicesLead: string
    whyEyebrow: string
    whyTitle: string
    whyLead: string
    clientsEyebrow: string
    clientsTitle: string
    clientsLead: string
    ctaTitle: string
    ctaLead: string
    ctaAction: string
  }
  about: {
    eyebrow: string
    title: string
    lead: string
    body: string
    slogan: string
    coverageTitle: string
    coverageBody: string
  }
  services: {
    eyebrow: string
    title: string
    lead: string
    items: {
      id: string
      title: string
      description: string
    }[]
  }
  projects: {
    eyebrow: string
    title: string
    lead: string
    galleryTitle: string
    clientsTitle: string
  }
  why: {
    items: {
      title: string
      body: string
    }[]
  }
  contact: {
    eyebrow: string
    title: string
    lead: string
    phoneLabel: string
    emailLabel: string
    webLabel: string
    formName: string
    formEmail: string
    formPhone: string
    formMessage: string
    formSubmit: string
    formNote: string
    locationTitle: string
    locationBody: string
  }
  footer: {
    rights: string
    servicesLine: string
  }
}
