import type { CSSProperties } from "react"
import type { KeyboardKey } from "../hooks/useKeyboardControls"

type KeyboardControlsProps = {
  keys: readonly KeyboardKey[]
  playKey: (key: KeyboardKey) => void
  pressedKeys: KeyboardKey[]
}

function KeyboardControls({ keys, playKey, pressedKeys }: KeyboardControlsProps) {

  return (
    <div className="keyboard-panel" aria-label="Keyboard">
      {keys.map((key, index) => {
        const isActive = pressedKeys.includes(key)
        const style = {
          "--delay": `${index * 70}ms`,
          "--glow": isActive ? "rgba(238, 175, 173, 0.7)" : "rgba(255,255,255,0.35)",
        } as CSSProperties

        return (
          <button
            key={key}
            type="button"
            className={`keyboard-key ${isActive ? "is-active" : ""}`.trim()}
            style={style}
            aria-label={`Tecla ${key}`}
            data-key={key}
            data-active={isActive}
            onClick={() => playKey(key)}
          >
            <span>{key}</span>
          </button>
        )
      })}
    </div>
  )
}

export default KeyboardControls
