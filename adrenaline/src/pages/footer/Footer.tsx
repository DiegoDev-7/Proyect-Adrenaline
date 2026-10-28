function Footer() {
  return (
    <footer className="footer-shell">
      <a href="#" className="footer-terms" aria-label="Terms and conditions">
        Terms and conditions
      </a>
      <small className="footer-copyright">
        © {new Date().getFullYear()} Adrenaline. All rights reserved.
      </small>
    </footer>
  )
}

export default Footer
