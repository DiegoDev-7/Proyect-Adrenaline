function Footer() {
  return (
    <footer className="footer-shell">
      <a href="#" className="footer-terms" aria-label="Términos y condiciones">
        Términos y condiciones
      </a>
      <small className="footer-copyright">
        © {new Date().getFullYear()} Adrenaline. Todos los derechos reservados.
      </small>
    </footer>
  )
}

export default Footer
