// React
import { Link } from "react-router-dom";


// Footer component
function Footer() {
  return (
    <footer className="footer-shell">

      <Link to="/" className="footer-terms" aria-label="Terms and conditions">
        Terms and conditions
      </Link>

      <small className="footer-copyright">
        © {new Date().getFullYear()} Adrenaline. All rights reserved.
      </small>

    </footer>
  )
}

export default Footer
