import { useState } from "react"
import cookieImage from "../../assets/image/cookie.png"

const consentStorageKey = "adrenaline-cookie-consent"

function hasSavedChoice() {
  try {
    const choice = window.localStorage.getItem(consentStorageKey)
    return choice === "accepted" || choice === "rejected"
  } catch (error) {
    console.error("Could not read cookie consent preference.", error)
    return false
  }
}

function Cookies() {
  const [hasChoice, setHasChoice] = useState(hasSavedChoice)
  const [saveError, setSaveError] = useState("")

  const saveChoice = (choice: "accepted" | "rejected") => {
    try {
      window.localStorage.setItem(consentStorageKey, choice)
      setHasChoice(true)
      setSaveError("")
    } catch (error) {
      console.error("Could not save cookie consent preference.", error)
      setSaveError("No pudimos guardar tu preferencia. Inténtalo de nuevo.")
    }
  }

  if (hasChoice) return null

  return (
    <aside className="cookie-notice" aria-label="Preferencias de cookies">
      <img className="cookie-notice__image" src={cookieImage} alt="cookie" />
      <div className="cookie-notice__content">
        <p className="cookie-notice__title">¿Aceptas las cookies?</p>
        <p className="cookie-notice__description">
          Usamos cookies para recordar tus preferencias en este dispositivo.
        </p>
        {saveError && (
          <p className="cookie-notice__error" role="alert">
            {saveError}
          </p>
        )}
        <div className="cookie-notice__actions">
          <button type="button" onClick={() => saveChoice("rejected")}>
            Rechazar
          </button>
          <button type="button" onClick={() => saveChoice("accepted")}>
            Aceptar
          </button>
        </div>
      </div>
    </aside>
  )
}

export default Cookies