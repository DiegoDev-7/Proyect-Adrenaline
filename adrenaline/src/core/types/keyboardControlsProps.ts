// Hooks
import type { KeyboardKey } from "../hooks/useKeyboardControls"


export type KeyboardControlsProps = {
  keys: readonly KeyboardKey[]
  playKey: (key: KeyboardKey) => void
  pressedKeys: KeyboardKey[]
}
