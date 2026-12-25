// Types
import { type TermsProps} from "./types/termsProp"


// Terms and conditions of the website
function Terms({ onBack }: TermsProps) {
  return (
    <main className="terms-page">

      <article className="terms-page__card" aria-labelledby="terms-page-title">

        <p className="terms-page__eyebrow">Adrenaline</p>

        <h1 className="terms-page__title" id="terms-page-title">
          Términos y condiciones
        </h1>

        <p className="terms-page__intro">
          Al usar esta web, aceptas las condiciones siguientes. Puedes disfrutar
          de Adrenaline libremente y sin crear una cuenta.
        </p>

        <section className="terms-page__section">
          <h2>Uso de la web</h2>
          <p>
            El acceso es gratuito y está pensado para el disfrute personal. No
            necesitas registrarte ni proporcionar datos personales para usar la
            experiencia. Usa la web de forma responsable y respetando la
            legislación aplicable.
          </p>
        </section>

        <section className="terms-page__section">
          <h2>Contenido y propiedad intelectual</h2>
          <p>
            Los sonidos del teclado y demás recursos originales de Adrenaline
            son creación propia de esta web y están protegidos por derechos de
            autor. No está permitido copiarlos, redistribuirlos ni utilizarlos
            fuera de la web sin autorización.
          </p>
          <p>
            Tampoco está permitido reproducir o reutilizar la identidad visual,
            los estilos, el diseño distintivo o la presentación de la
            experiencia. El acceso a la web no transfiere derechos sobre estos
            elementos.
          </p>
        </section>

        <section className="terms-page__section">
          <h2>Privacidad y almacenamiento</h2>
          <p>
            Adrenaline no requiere una cuenta, ni recopila, vende o comparte
            datos personales para ofrecer sus funciones. La web puede guardar
            cookies o preferencias técnicas en tu dispositivo —por ejemplo,
            para recordar tu elección de consentimiento—. Puedes administrar o
            eliminar esos datos desde la configuración de tu navegador; hacerlo
            podría afectar algunas preferencias.
          </p>
        </section>

        <section className="terms-page__section">
          <h2>Disponibilidad y cambios</h2>
          <p>
            Podemos actualizar, modificar o retirar funciones y contenido para
            mantener o mejorar la web. Procuramos que la experiencia esté
            disponible, pero no podemos garantizar un funcionamiento
            ininterrumpido en todos los dispositivos o navegadores.
          </p>
        </section>

        <button type="button" className="terms-page__back" onClick={onBack}>
          Volver
        </button>

      </article>

    </main>
  )
}

export default Terms
