// Types
import type { VolumeControlProps } from "../types/volumeControlProps"


// Component volume
function VolumeControl({
  volume,
  isMuted,
  isPlaying,
  showVolumeValue,
  onVolumeChange,
  onMuteToggle,
  onPlayPauseToggle,
}: VolumeControlProps) {
  
  const volumePercent = Math.round(volume * 100)

  return (
    <div className="volume-control" aria-label="Volume control">

      {/* Show how many percent there are in the volume bar */}
      <div className={`volume-percent${showVolumeValue ? " is-visible" : ""}`}>
        {isMuted ? "0%" : `${volumePercent}%`}
      </div>

      {/* Buttons to configure the song */}
      <div className="volume-stack">

        <button
          className="volume-pause"
          type="button"
          onClick={onPlayPauseToggle}
          aria-label={isPlaying ? "Pause song" : "Play song"}
        >

          {isPlaying ? "❚❚" : "▶"}

        </button>

        <button
          className="volume-mute"
          type="button"
          onClick={onMuteToggle}
          aria-label={isMuted ? "Unmute" : "Mute"}
          aria-pressed={isMuted}
        >

          {isMuted ? "×" : "♪"}

        </button>

      </div>

      {/* Volume bar */}
      <div className="volume-slider-wrap">

        <input
          className="volume-slider"
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          aria-label="Volume"
          onChange={(event) => onVolumeChange(Number(event.target.value))}
        />

      </div>

    </div>
  )
}

export default VolumeControl
