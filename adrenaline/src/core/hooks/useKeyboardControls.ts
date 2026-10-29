// Hooks
import { useCallback, useEffect, useRef, useState } from "react"


// Keys
const keyMap = ["A", "S", "D", "F", "G", "H", "J", "K", "L", "Ñ"] as const

// Type
export type KeyboardKey = (typeof keyMap)[number]

// Songs
const keySounds: Record<KeyboardKey, string> = {
  A: new URL("../../assets/audio/A/A1.mp3", import.meta.url).href,
  S: new URL("../../assets/audio/A/A2.mp3", import.meta.url).href,
  D: new URL("../../assets/audio/A/A3.mp3", import.meta.url).href,
  F: new URL("../../assets/audio/A/A4.mp3", import.meta.url).href,
  G: new URL("../../assets/audio/A/A5.mp3", import.meta.url).href,
  H: new URL("../../assets/audio/A/A6.mp3", import.meta.url).href,
  J: new URL("../../assets/audio/A/A7.mp3", import.meta.url).href,
  K: new URL("../../assets/audio/A/A8.mp3", import.meta.url).href,
  L: new URL("../../assets/audio/A/A9.mp3", import.meta.url).href,
  Ñ: new URL("../../assets/audio/A/A10.mp3", import.meta.url).href,
}

// Physical Keyboard
const physicalKeyMap: Record<string, KeyboardKey> = {
  a: "A",
  s: "S",
  d: "D",
  f: "F",
  g: "G",
  h: "H",
  j: "J",
  k: "K",
  l: "L",
  ñ: "Ñ",
  n: "Ñ",
}


/**
 * Custom hook for handling physical keyboard input and playing
 * the corresponding keyboard sounds.
**/
export function useKeyboardControls() {
  // List of currently pressed keyboard keys
  const [pressedKeys, setPressedKeys] = useState<KeyboardKey[]>([])

  // Current volume level for keyboard sounds
  const [volume, setVolume] = useState(0.1)

  // Track pressed keys without triggering unnecessary re-renders
  const pressedKeysRef = useRef(new Set<KeyboardKey>())

  // Store audio elements associated with each keyboard key
  const audioByKeyRef = useRef(new Map<KeyboardKey, HTMLAudioElement>())

  // Keep the latest volume value accessible to event handlers
  const volumeRef = useRef(0.1)


  // Update the volume of all keyboard sounds
  const changeVolume = useCallback((nextVolume: number) => {
    volumeRef.current = nextVolume
    setVolume(nextVolume)

    audioByKeyRef.current.forEach((audio) => {
      audio.volume = nextVolume
    })
  }, [])


  // Play the sound associated with a keyboard key
  const playKey = useCallback((key: KeyboardKey) => {
    const audio = audioByKeyRef.current.get(key)

    if (!audio || volumeRef.current === 0) return

    audio.currentTime = 0
    void audio.play().catch((error: unknown) => {
      console.error(`Could not play keyboard sound for ${key}.`, error)
    })
  }, [])


  // Initialize keyboard sounds and register global keyboard event listeners
  useEffect(() => {
    const audioByKey = new Map<KeyboardKey, HTMLAudioElement>()

    // Create and configure an audio element for each mapped key
    for (const key of keyMap) {
      const audio = new Audio(keySounds[key])
      audio.preload = "auto"
      audio.volume = volumeRef.current
      audioByKey.set(key, audio)
    }

    audioByKeyRef.current = audioByKey

    // Handle key presses and prevent repeated triggers while a key is held
    const handleKeyDown = (event: KeyboardEvent) => {
      const mappedKey = physicalKeyMap[event.key.toLowerCase()]

      if (!mappedKey || pressedKeysRef.current.has(mappedKey)) return

      pressedKeysRef.current.add(mappedKey)
      setPressedKeys((previous) => [...previous, mappedKey])
      playKey(mappedKey)
    }

    // Handle key releases and update the list of pressed keys
    const handleKeyUp = (event: KeyboardEvent) => {
      const mappedKey = physicalKeyMap[event.key.toLowerCase()]

      if (!mappedKey) return

      pressedKeysRef.current.delete(mappedKey)
      setPressedKeys((previous) => previous.filter((key) => key !== mappedKey))
    }

    // Reset pressed keys when the browser window loses focus
    const handleBlur = () => {
      pressedKeysRef.current.clear()
      setPressedKeys([])
    }


    // Register keyboard and window focus event listeners
    window.addEventListener("keydown", handleKeyDown)
    window.addEventListener("keyup", handleKeyUp)
    window.addEventListener("blur", handleBlur)

    // Remove event listeners and release audio resources during cleanup
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("keyup", handleKeyUp)
      window.removeEventListener("blur", handleBlur)
      audioByKey.forEach((audio) => audio.pause())
      audioByKeyRef.current.clear()
    }
  }, [playKey])

  // Expose keyboard controls and state to the consuming component
  return {
    keys: keyMap,
    pressedKeys,
    playKey,
    volume,
    changeVolume,
  }
}
