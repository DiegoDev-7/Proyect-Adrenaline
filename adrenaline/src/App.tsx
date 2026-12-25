// Hooks
import { useEffect, useState } from "react"

// Pages
import Header from "./pages/header/Header"
import Footer from "./pages/footer/Footer"
import Main from "./pages/main/main"
import GoCore from "./pages/goCore/goCore"
import Loader from "./pages/defaultLoad/loader"
import LegalPage from "./pages/legal/LegalPage"
import Terms from "./pages/Terms/Terms"

// Types
import { type LegalPageType } from "./pages/legal/types/legalProps"


// Key to save terms
const termsStorageKey = "adrenaline-terms-accepted"


// Read the saved terms acceptance status from local storage
function readTermsAcceptance() {
  try {

    return {
      hasAcceptedTerms: window.localStorage.getItem(termsStorageKey) === "true",
      storageError: "",
    }

  } catch (error) {

    console.error("Could not read the saved terms acceptance.", error)

    return {
      hasAcceptedTerms: false,
      storageError: "We couldn't check your saved preference. Please accept to continue.",
    }

  }
}


// Main component
function App() {
  const [termsAcceptance, setTermsAcceptance] = useState(readTermsAcceptance)
  const [isLoading, setIsLoading] = useState(true)
  const [legalView, setLegalView] = useState<LegalPageType | null>(null)
  const [isTermsOpen, setIsTermsOpen] = useState(false)


  // Timer to show the next component
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false)
    }, 7200)

    return () => window.clearTimeout(timer)
  }, [])


  // Asset localstorage is assigned based on whether the client accepts or rejects and conditions 
  const acceptTerms = () => {
    try {

      window.localStorage.setItem(termsStorageKey, "true")

      setTermsAcceptance({ hasAcceptedTerms: true, storageError: "" })

    } catch (error) {

      console.error("Could not save the terms acceptance.", error)
      
      setTermsAcceptance((current) => ({
        ...current,
        storageError: "We couldn't save your acceptance. Please try again.",
      }))
      
    }
  }

  const openLegal = (type: LegalPageType) => {
    if (type === "conditions") {
      setIsTermsOpen(true)
      return
    }

    setLegalView(type)
  }


  // Component Loader
  if (isLoading) {
    return (
      <div className="app-shell">
        <Loader />
      </div>
    )
  }

  if (isTermsOpen) {
    return <Terms onBack={() => setIsTermsOpen(false)} />
  }


  // Component Legal
  if (legalView) {
    return <LegalPage type={legalView} onBack={() => setLegalView(null)} />
  }


  // Component System Core
  if (!termsAcceptance.hasAcceptedTerms) {
    return (
      <GoCore
        storageError={termsAcceptance.storageError}
        onAccept={acceptTerms}
        onOpenLegal={openLegal}
      />
    )
  }

  return (
    <div className="app-shell">

      <Header />

      <Main />

      <Footer onOpenTerms={() => setIsTermsOpen(true)} />

    </div>
  )
}

export default App
