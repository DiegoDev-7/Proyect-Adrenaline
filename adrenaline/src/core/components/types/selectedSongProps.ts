import type { SoundBank } from "../../hooks/types/useKeyboardControls.types"

export type SelectedSongProps = {
  selectedBank: SoundBank | "custom"
  onBankChange: (bank: SoundBank) => void
}
