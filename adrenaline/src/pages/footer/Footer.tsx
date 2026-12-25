// Types
import { type FooterProps } from "./types/footerProps"


// Footer component
function Footer({ onOpenTerms }: FooterProps) {
  return (
    <footer className="footer-shell">

      <button type="button" onClick={onOpenTerms} className="footer-terms">
        Terms and conditions
      </button>

      <small className="footer-copyright">
        © {new Date().getFullYear()} Adrenaline. All rights reserved.
      </small>

    </footer>
  )
}

export default Footer
