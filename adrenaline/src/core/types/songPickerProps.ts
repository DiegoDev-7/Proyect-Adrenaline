// Types
import type { Song } from "../types/songs"


export type SongPickerProps = {
  songs: Song[]
  selectedSong: number
  isPlaying: boolean
  onSelectSong: (index: number) => void
}
