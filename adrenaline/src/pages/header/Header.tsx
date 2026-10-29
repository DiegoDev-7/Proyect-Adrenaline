// Images
import catAnimal from "../../assets/image/catAnimalBlack.png"


// Header component
function Header() {
  return (
    <header className="header-shell" aria-label="Main header">

      <div className="header-brand">

        <img className="header-brand__image" src={catAnimal} alt="Cat animal logo" />

      </div>

    </header>
  )
}

export default Header
