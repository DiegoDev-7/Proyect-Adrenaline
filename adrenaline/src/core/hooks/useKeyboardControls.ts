import { useCallback, useEffect, useRef, useState } from "react"

const keyMap = ["A", "S", "D", "F", "G", "H", "J", "K", "L", "Ñ"] as const
export type KeyboardKey = (typeof keyMap)[number]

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

export function useKeyboardControls() {
  const [pressedKeys, setPressedKeys] = useState<KeyboardKey[]>([])
  const [volume, setVolume] = useState(0.1)
  const pressedKeysRef = useRef(new Set<KeyboardKey>())
  const audioByKeyRef = useRef(new Map<KeyboardKey, HTMLAudioElement>())
  const volumeRef = useRef(0.1)

  const changeVolume = useCallback((nextVolume: number) => {
    volumeRef.current = nextVolume
    setVolume(nextVolume)

    audioByKeyRef.current.forEach((audio) => {
      audio.volume = nextVolume
    })
  }, [])

  const playKey = useCallback((key: KeyboardKey) => {
    const audio = audioByKeyRef.current.get(key)

    if (!audio || volumeRef.current === 0) return

    audio.currentTime = 0
    void audio.play().catch((error: unknown) => {
      console.error(`Could not play keyboard sound for ${key}.`, error)
    })
  }, [])

  useEffect(() => {
    const audioByKey = new Map<KeyboardKey, HTMLAudioElement>()

    for (const key of keyMap) {
      const audio = new Audio(keySounds[key])
      audio.preload = "auto"
      audio.volume = volumeRef.current
      audioByKey.set(key, audio)
    }

    audioByKeyRef.current = audioByKey

    const handleKeyDown = (event: KeyboardEvent) => {
      const mappedKey = physicalKeyMap[event.key.toLowerCase()]

      if (!mappedKey || pressedKeysRef.current.has(mappedKey)) return

      pressedKeysRef.current.add(mappedKey)
      setPressedKeys((previous) => [...previous, mappedKey])
      playKey(mappedKey)
    }

    const handleKeyUp = (event: KeyboardEvent) => {
      const mappedKey = physicalKeyMap[event.key.toLowerCase()]

      if (!mappedKey) return

      pressedKeysRef.current.delete(mappedKey)
      setPressedKeys((previous) => previous.filter((key) => key !== mappedKey))
    }

    const handleBlur = () => {
      pressedKeysRef.current.clear()
      setPressedKeys([])
    }

    window.addEventListener("keydown", handleKeyDown)
    window.addEventListener("keyup", handleKeyUp)
    window.addEventListener("blur", handleBlur)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("keyup", handleKeyUp)
      window.removeEventListener("blur", handleBlur)
      audioByKey.forEach((audio) => audio.pause())
      audioByKeyRef.current.clear()
    }
  }, [playKey])

  return {
    keys: keyMap,
    pressedKeys,
    playKey,
    volume,
    changeVolume,
  }
}
