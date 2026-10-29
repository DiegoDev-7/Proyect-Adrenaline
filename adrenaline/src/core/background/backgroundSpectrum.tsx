// System Core
import AudioSpectrum from "../audioSpectrum/audioSpectrum"

// Types
import type { BackgroundSpectrumProps } from "../types/backgroundProps"


// Spectrum background component
function BackgroundSpectrum({ activeKeys }: BackgroundSpectrumProps) {
  return (
    <div className="background-spectrum" aria-hidden="true">
      
      <div className="background-spectrum__inner">

        <AudioSpectrum activeKeys={activeKeys} />

      </div>
      
    </div>
  )
}

export default BackgroundSpectrum
