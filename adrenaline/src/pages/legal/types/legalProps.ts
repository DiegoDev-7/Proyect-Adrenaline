type LegalPageType = "conditions" | "usage"

export type LegalPageProps = {
  type: LegalPageType
  onBack: () => void
}

export const legalContent: Record<LegalPageType, { eyebrow: string; title: string; paragraphs: string[] }> = {
  conditions: {
    eyebrow: "Terms and Conditions",
    title: "Conditions for using Adrenaline",
    paragraphs: [
      "Adrenaline is an interactive music experience designed for personal use.",
      "By continuing, you agree to use the website in a respectful and intended way, without disturbing other users or violating any local or platform rules.",
      "We reserve the right to update the available content and features at any time without prior notice.",
    ],
  },
  usage: {
    eyebrow: "Terms of Use",
    title: "Usage rules and media rights",
    paragraphs: [
      "Music, media and visual assets used in the experience remain the property of their original creators and rights holders.",
      "This website does not grant you the right to distribute, copy, remix, or commercialize those materials.",
      "Your acceptance is stored in this browser so you will not be asked again on this device.",
    ],
  },
}

export type { LegalPageType }
