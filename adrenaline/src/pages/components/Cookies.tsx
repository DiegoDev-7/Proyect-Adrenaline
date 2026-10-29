// Hooks
import { useState } from "react"

// Images
import cookieImage from "../../assets/image/cookie.png"


// Key to save cookie
const consentStorageKey = "adrenaline-cookie-consent"


// Select service
function hasSavedChoice() {
  try {

    const choice = window.localStorage.getItem(consentStorageKey)

    return choice === "accepted" || choice === "rejected"

  } catch (error) {

    console.error("Could not read cookie consent preference.", error)

    return false

  }
}


// Panel Cookies
function Cookies() {
  const [hasChoice, setHasChoice] = useState(hasSavedChoice)
  const [saveError, setSaveError] = useState("")

  // Assign a localstorage for accept cookies
  const saveChoice = (choice: "accepted" | "rejected") => {
    try {
      
      window.localStorage.setItem(consentStorageKey, choice)
      
      setHasChoice(true)
      
      setSaveError("")
        
    } catch (error) {

      console.error("Could not save cookie consent preference.", error)

      setSaveError("We were unable to save your preference. Please try again.")

    }
  }

  if (hasChoice) return null


  return (
    <aside className="cookie-notice" aria-label="Preferencias de cookies">

      <img className="cookie-notice__image" src={cookieImage} alt="cookie" />

      <div className="cookie-notice__content">

        <p className="cookie-notice__title">You accept cookies?</p>

        <p className="cookie-notice__description">
          We use cookies to remember your preferences on this device.
        </p>


        {/* Error message */}
        {saveError && (
          <p className="cookie-notice__error" role="alert">
            {saveError}
          </p>
        )}

        <div className="cookie-notice__actions">

          <button type="button" onClick={() => saveChoice("rejected")}>
            Reject
          </button>

          <button type="button" onClick={() => saveChoice("accepted")}>
            Accept
          </button>

        </div>

      </div>

    </aside>
  )
}

export default Cookies