// Keys
export const keyboardKeys = ["A", "S", "D", "F", "G", "H", "J", "K", "L", "Ñ"] as const
export type KeyboardKey = (typeof keyboardKeys)[number]

// Letter of bank to select the sounds
export const soundBanks = ["A", "AB1", "AB2", "B", "C"] as const
export type SoundBank = (typeof soundBanks)[number]

// All Sounds to select
export const soundBankFiles = {
  A: ["A1.mp3", "A2.mp3", "A3.mp3", "A4.mp3", "A5.mp3", "A6.mp3", "A7.mp3", "A8.mp3", "A9.mp3", "A10.mp3"],
  AB1: ["A1.mp3", "A1G1.mp3", "B1.mp3", "B1A1.mp3", "D1.mp3", "E1.mp3", "E1D1.mp3", "F1.mp3", "G1.mp3", "G1F1.mp3"],
  AB2: ["A2.mp3", "A2G2.mp3", "B2.mp3", "B2A2.mp3", "D2.mp3", "E2.mp3", "E2D2.mp3", "F2.mp3", "G2.mp3", "G2F2.mp3"],
  B: ["FatBeat1.mp3", "FatBeat2.mp3", "FatBeat3.mp3", "FatBeat4.mp3", "FatBeatEd5.mp3", "FatBeatEd6.mp3", "FatBeatEd7.mp3", "FatBeatEd8.mp3", "FatBeatEd9.mp3", "FatBeatEd10.mp3"],
  C: ["C1.mp3", "C2.mp3", "C3.mp3", "C4.mp3", "C5.mp3", "C6.mp3", "C7.mp3", "C8.mp3", "C9.mp3", "C10.mp3"],
} as const satisfies Record<SoundBank, readonly string[]>


// Selection of file sounds
export type SoundSelection = `${SoundBank}/${(typeof soundBankFiles)[SoundBank][number]}`
