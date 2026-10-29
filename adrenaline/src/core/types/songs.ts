// Images
import killHim from "../../assets/image/killHim.png"
import radioCover from "../../assets/image/0kxJA.png"
import shakeThat from "../../assets/image/shakeThat.jpg"
import theDifference from "../../assets/image/theDifference.png"


export type Song = {
  title: string
  src: string
  cover: string
}


// Structure
export const songs: Song[] = [
  {
    title: "Kill You",
    src: new URL("../../assets/audio/songs/Eminem - Kill You (Instrumental) - Instru-MENTAL.mp3", import.meta.url).href,
    cover: killHim,
  },
  {
    title: "What's The Difference",
    src: new URL("../../assets/audio/songs/What's The Difference (Instrumental) - Dr. Dre.mp3", import.meta.url).href,
    cover: theDifference,
  },
  {
    title: "Shake That",
    src: new URL("../../assets/audio/songs/Eminem - Shake That (Official Instrumental) - Solid-Snake4444.mp3", import.meta.url).href,
    cover: shakeThat,
  },
  {
    title: "Radio",
    src: "http://4stream.pl:18272/stream",
    cover: radioCover,
  },
]
