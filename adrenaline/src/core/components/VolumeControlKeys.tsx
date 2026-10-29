// Types
import type { VolumeControlKeysProps } from "../types/voluemeControlKeysProps"


// Volume control keyboard keys
function VolumeControlKeys({
  volume,
  onVolumeChange,
}: VolumeControlKeysProps) {

  return (
    <div className="keyboard-volume-control" aria-label="Keyboard sounds volume">
      <input
        className="keyboard-volume-control__slider"
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={volume}
        aria-label="Keyboard sounds volume"
        onChange={(event) => onVolumeChange(Number(event.target.value))}
      />
    </div>
  )
}

export default VolumeControlKeys
