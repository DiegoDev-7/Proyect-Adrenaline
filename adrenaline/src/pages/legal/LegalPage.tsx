// Images
import catLogo from "../../assets/image/catAnimalBlack.png"

// Types
import { legalContent, type LegalPageProps } from "../types/legalProps"


// Component legal
function LegalPage({ type, onBack }: LegalPageProps) {
  const content = legalContent[type]

  return (
    <main className="legal-page">

      <section className="legal-page__card" aria-labelledby="legal-page-title">

        <div className="legal-page__brand">

          <img src={catLogo} alt="Cat Adrenaline" />

          <span>Adrenaline</span>

        </div>

        <div className="legal-page__eyebrow">{content.eyebrow}</div>

        <h1 className="legal-page__title" id="legal-page-title">
          {content.title}
        </h1>


        {/* Description conditions */}
        <div className="legal-page__content">
          {content.paragraphs.map((paragraph) => (

            <p key={paragraph} className="legal-page__copy">
              {paragraph}
            </p>

          ))}
        </div>

        <button type="button" className="legal-page__back" onClick={onBack}>
          Back
        </button>

      </section>

    </main>
  )
}
export default LegalPage
