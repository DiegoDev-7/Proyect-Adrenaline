import AudioSpectrum from "../audioSpectrum/audioSpectrum"

type BackgroundSpectrumProps = {
  activeKeys: readonly string[]
}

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
