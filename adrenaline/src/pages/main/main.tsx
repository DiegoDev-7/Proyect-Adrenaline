// Components
import FallingFlowers from "../components/FallingFlowers"
import Cookies from "../components/Cookies"

// System Core
import AudioPlayer from "../../core/audioPlayer/AudioPlayer"


// Main component
function Main() {
  return (
    <main className="main-shell" aria-label="Main content area">

      <FallingFlowers />

      <AudioPlayer />

      <Cookies />

    </main>
  )
}

export default Main
