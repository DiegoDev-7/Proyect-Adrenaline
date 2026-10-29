// Hooks
import { useEffect, useState } from "react"

// Pages
import Header from "./pages/header/Header"
import Footer from "./pages/footer/Footer"
import Main from "./pages/main/main"
import GoCore from "./pages/goCore/goCore"
import Loader from "./pages/defaultLoad/loader"
import LegalPage from "./pages/legal/LegalPage"
import { type LegalPageType } from "./pages/types/legalProps"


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


  // Component Loader
  if (isLoading) {
    return (
      <div className="app-shell">
        <Loader />
      </div>
    )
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
        onOpenLegal={(type) => setLegalView(type)}
      />
    )
  }

  return (
    <div className="app-shell">

      <Header />

      <Main />

      <Footer />

    </div>
  )
}

export default App
