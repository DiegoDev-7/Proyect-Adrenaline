/**
 * Keyboard controls and audio state for the drum-pad interface.
 *
 * Maps physical keys to preloaded sound elements, and persists the selected
 * sound bank in localStorage.
 */

// Hooks
import { useCallback, useEffect, useRef, useState } from "react"

// Types
import { keyboardKeys as keyMap, soundBankFiles } from "./types/useKeyboardControls.types"
import type { KeyboardKey, SoundBank, SoundSelection } from "./types/useKeyboardControls.types"


// Default mapping used when no saved selection exists for a key.
const defaultSoundSelections: Record<KeyboardKey, SoundSelection> = {
  A: "A/A1.mp3",
  S: "A/A2.mp3",
  D: "A/A3.mp3",
  F: "A/A4.mp3",
  G: "A/A5.mp3",
  H: "A/A6.mp3",
  J: "A/A7.mp3",
  K: "A/A8.mp3",
  L: "A/A9.mp3",
  Ñ: "A/A10.mp3",
}

// Resolve and preload all supported sound files through Vite's asset pipeline.
const audioAssets = import.meta.glob<string>(
  "../../assets/audio/{A,AB1,AB2,B,C}/*.mp3",
  { eager: true, query: "?url", import: "default" },
)


const soundBankStorageKey = "keyboardSoundBanks"

// Checks that a stored value identifies an available sound bank.
function isSoundBank(value: unknown): value is SoundBank {
  return typeof value === "string" && Object.hasOwn(soundBankFiles, value)
}

function isSoundSelection(value: unknown): value is SoundSelection {
  if (typeof value !== "string") return false

  const [bank, filename, ...extraParts] = value.split("/")
  return extraParts.length === 0
    && isSoundBank(bank)
    && soundBankFiles[bank].some((bankFilename) => bankFilename === filename)
}

// Reads and validates saved per-key selections, ignoring damaged or unknown entries.
function getStoredSoundSelections(): Partial<Record<KeyboardKey, SoundSelection>> {
  let savedSelections: string | null
  try {
    savedSelections = window.localStorage.getItem(soundBankStorageKey)
  } catch (error) {
    console.error(`Could not read localStorage "${soundBankStorageKey}".`, error)
    return {}
  }

  if (!savedSelections) return {}

  let parsed: unknown
  try {
    parsed = JSON.parse(savedSelections)
  } catch (error) {
    console.error(`Could not parse localStorage "${soundBankStorageKey}".`, error)
    return {}
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    console.error(`localStorage "${soundBankStorageKey}" must contain a JSON object.`)
    return {}
  }

  const savedSelectionsByKey: Partial<Record<KeyboardKey, SoundSelection>> = {}
  for (const key of keyMap) {
    const selection = (parsed as Record<string, unknown>)[key]
    if (selection === undefined) continue

    if (isSoundSelection(selection)) {
      savedSelectionsByKey[key] = selection
    } else {
      console.warn(`Ignoring invalid sound selection "${String(selection)}" for keyboard key ${key}.`)
    }
  }

  return savedSelectionsByKey
}

// Reports "custom" when the keys are assigned from more than one sound bank.
function getConfiguredSoundBank(): SoundBank | "custom" {
  if (typeof window === "undefined") return "A"

  const storedSelections = getStoredSoundSelections()
  const configuredBanks = keyMap.map((key) => storedSelections[key]?.split("/")[0]
    ?? defaultSoundSelections[key].split("/")[0])
  const firstConfiguredBank = configuredBanks[0]

  return firstConfiguredBank
    && configuredBanks.every((bank) => bank === firstConfiguredBank)
    && isSoundBank(firstConfiguredBank)
    ? firstConfiguredBank
    : "custom"
}

// Builds the sound selection for a key according to its index in the bank.
function getSelectionForKey(bank: SoundBank, key: KeyboardKey): SoundSelection {
  return `${bank}/${soundBankFiles[bank][keyMap.indexOf(key)]}` as SoundSelection
}

// Gets the Vite asset URL for a saved or generated sound selection.
function getSoundUrl(selection: SoundSelection): string {
  const assetPath = `../../assets/audio/${selection}`
  const url = audioAssets[assetPath]

  if (!url) {
    throw new Error(`Keyboard sound asset not found: ${assetPath}`)
  }

  return url
}

// Browser key names, including the two aliases that can represent ñ.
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
 * Handles physical keyboard input, playback, volume, and sound-bank selection.
 *
 * @returns The mapped keys, pressed-key state, volume controls, playback
 * function, and the currently selected sound bank.
 */
export function useKeyboardControls() {
  const [pressedKeys, setPressedKeys] = useState<KeyboardKey[]>([])
  const [volume, setVolume] = useState(0.1)
  const [selectedSoundBank, setSelectedSoundBank] = useState<SoundBank | "custom">(getConfiguredSoundBank)

  // Refs keep event handlers current without duplicating state updates or audio elements.
  const pressedKeysRef = useRef(new Set<KeyboardKey>())
  const audioByKeyRef = useRef(new Map<KeyboardKey, HTMLAudioElement>())
  const volumeRef = useRef(0.1)


  // Updates live playback volume while keeping event handlers synchronous.
  const changeVolume = useCallback((nextVolume: number) => {
    volumeRef.current = nextVolume
    setVolume(nextVolume)

    audioByKeyRef.current.forEach((audio) => {
      audio.volume = nextVolume
    })
  }, [])

  // Applies one bank to every key and persists the complete mapping.
  const changeSoundBank = useCallback((bank: SoundBank) => {
    const selections: Partial<Record<KeyboardKey, SoundSelection>> = {}
    for (const key of keyMap) {
      selections[key] = getSelectionForKey(bank, key)
    }

    try {
      window.localStorage.setItem(soundBankStorageKey, JSON.stringify(selections))
    } catch (error) {
      console.error(`Could not save keyboard sounds to localStorage "${soundBankStorageKey}".`, error)
      return
    }

    for (const key of keyMap) {
      const audio = audioByKeyRef.current.get(key)
      if (!audio) continue

      audio.src = getSoundUrl(getSelectionForKey(bank, key))
      audio.load()
    }
    setSelectedSoundBank(bank)
  }, [])


  // Restarts the key's audio sample; a zero volume prevents playback.
  const playKey = useCallback((key: KeyboardKey) => {
    const audio = audioByKeyRef.current.get(key)

    if (!audio || volumeRef.current === 0) return

    audio.currentTime = 0
    void audio.play().catch((error: unknown) => {
      console.error(`Could not play keyboard sound for ${key}.`, error)
    })
  }, [])


  // Create the audio pool once, then attach browser-level keyboard listeners.
  useEffect(() => {
    const audioByKey = new Map<KeyboardKey, HTMLAudioElement>()
    const storedSoundSelections = getStoredSoundSelections()

    // Preload and configure one independent element for every mapped key.
    for (const key of keyMap) {
      const selection = storedSoundSelections[key] ?? defaultSoundSelections[key]
      const audio = new Audio(getSoundUrl(selection))
      audio.preload = "auto"
      audio.volume = volumeRef.current
      audioByKey.set(key, audio)
    }

    audioByKeyRef.current = audioByKey

    // Ignore auto-repeat events while the same physical key remains held.
    const handleKeyDown = (event: KeyboardEvent) => {
      const mappedKey = physicalKeyMap[event.key.toLowerCase()]

      if (!mappedKey || pressedKeysRef.current.has(mappedKey)) return

      pressedKeysRef.current.add(mappedKey)
      setPressedKeys((previous) => [...previous, mappedKey])
      playKey(mappedKey)
    }

    // Remove released keys from both the ref set and React state.
    const handleKeyUp = (event: KeyboardEvent) => {
      const mappedKey = physicalKeyMap[event.key.toLowerCase()]

      if (!mappedKey) return

      pressedKeysRef.current.delete(mappedKey)
      setPressedKeys((previous) => previous.filter((key) => key !== mappedKey))
    }

    // Blur cannot emit keyup events, so clear held-key state explicitly.
    const handleBlur = () => {
      pressedKeysRef.current.clear()
      setPressedKeys([])
    }


    // Window listeners allow the hook to work anywhere in the interface.
    window.addEventListener("keydown", handleKeyDown)
    window.addEventListener("keyup", handleKeyUp)
    window.addEventListener("blur", handleBlur)

    // Tear down listeners and audio resources when the hook unmounts.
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
    selectedSoundBank,
    changeSoundBank,
  }
}
