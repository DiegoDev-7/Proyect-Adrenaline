import FallingFlowers from "../components/FallingFlowers"
import AudioPlayer from "../../core/audioPlayer/AudioPlayer"

function Main() {
  return (
    <main className="main-shell" aria-label="Main content area">
      <FallingFlowers />

      <AudioPlayer />
    </main>
  )
}

export default Main
