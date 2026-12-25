// Hooks Keyboard sound bank selector
import { soundBanks } from "../hooks/types/useKeyboardControls.types"
import type { SelectedSongProps } from "./types/selectedSongProps"


// Option to select the sounds for the keyboard
function SelectedSong({ selectedBank, onBankChange }: SelectedSongProps) {
  return (
    <div className="selected-song">

      <label className="selected-song__label" htmlFor="keyboard-sound-bank">
        Keyboard sounds
      </label>

      <div className="selected-song__select-wrap">

        <span className="selected-song__select-icon" aria-hidden="true">
          ♫
        </span>

        <select
          className="selected-song__select"
          id="keyboard-sound-bank"
          value={selectedBank}
          onChange={(event) => {
            const bank = soundBanks.find((soundBank) => soundBank === event.currentTarget.value)
            if (bank) onBankChange(bank)
          }}
        >

          {selectedBank === "custom" && (
            <option value="custom" disabled>
              Custom
            </option>
          )}

          {soundBanks.map((bank) => (
            <option key={bank} value={bank}>
              {bank === "A" ? "A" : bank}
            </option>
          ))}
          
        </select>

      </div>
      
    </div>
  )
}

export default SelectedSong
