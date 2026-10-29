// Types
import type { AudioSpectrumProps } from "../types/audioSprectrumProps"


// Keys
const spectrumKeys = ["A", "S", "D", "F", "G", "H", "J", "K", "L", "Ñ"] as const

// Audio spectrum component
function AudioSpectrum({ count = 10, activeKeys = [] }: AudioSpectrumProps) {
  return (
    <>
      {Array.from({ length: count }, (_, index) => (
        <div className="box-spectrum" key={index}>
          <div className={`filled-spectrum${activeKeys.includes(spectrumKeys[index]) ? " is-active" : ""}`} />
        </div>
      ))}
    </>
  )
}

export default AudioSpectrum
