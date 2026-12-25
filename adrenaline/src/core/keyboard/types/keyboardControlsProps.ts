// Hooks
import type { KeyboardKey } from "../../hooks/types/useKeyboardControls.types"


export type KeyboardControlsProps = {
  keys: readonly KeyboardKey[]
  playKey: (key: KeyboardKey) => void
  pressedKeys: KeyboardKey[]
}
