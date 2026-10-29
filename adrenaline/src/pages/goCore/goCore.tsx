// React
import { Link } from "react-router-dom"

// Hooks
import { useEffect, useState } from "react"

// Images
import catLogo from "../../assets/image/catAnimalBlack.png"

// Types
import type { GoCoreProps } from "../types/goCore"



// Conditions filter
function GoCore({ storageError, onAccept, onOpenLegal }: GoCoreProps) {
  const [hasAcceptedConditions, setHasAcceptedConditions] = useState(false)
  const [hasAcceptedUsage, setHasAcceptedUsage] = useState(false)

  // Accept conditions
  useEffect(() => {
    if (hasAcceptedConditions && hasAcceptedUsage) {
      onAccept()
    }
  }, [hasAcceptedConditions, hasAcceptedUsage, onAccept])


  return (
    <main className="go-core">

      <section className="go-core__card" aria-labelledby="go-core-title">

        {/* A brief description */}
        <div className="go-core__brand">
          <img src={catLogo} alt="Cat Adrenaline" />
          <span>Adrenaline</span>
        </div>

        <div className="go-core__eyebrow">Before continuing</div>

        <h1 className="go-core__title" id="go-core-title">
          Accept all of our conditions for continue
        </h1>

        <p className="go-core__intro">
          Review and confirm both agreements to access the full experience.
        </p>


        {/* Checkboxes with conditions */}
        <div className="go-core__terms">

          <label className="go-core__consent">

            <input
              type="checkbox"
              checked={hasAcceptedConditions}
              onChange={(event) => setHasAcceptedConditions(event.target.checked)}
            />

            <span>

              I accept the

              <Link
                to="#"
                className="go-core__link"
                onClick={(event) => {
                  event.preventDefault()
                  event.stopPropagation()
                  onOpenLegal("conditions")
                }}
              >
                Terms and Conditions
              </Link>

              of the platform.

            </span>

          </label>


          <label className="go-core__consent">

            <input
              type="checkbox"
              checked={hasAcceptedUsage}
              onChange={(event) => setHasAcceptedUsage(event.target.checked)}
            />

            <span>

              I accept the

              <Link
                to="#"
                className="go-core__link"
                onClick={(event) => {
                  event.preventDefault()
                  event.stopPropagation()
                  onOpenLegal("usage")
                }}
              >

                Terms of Use

              </Link>

              for this musical experience.

            </span>

          </label>

        </div>


        {/* Get errors */}
        {storageError && (
          <p className="go-core__error" role="alert">
            {storageError}
          </p>
        )}

      </section>

    </main>
  )
}

export default GoCore