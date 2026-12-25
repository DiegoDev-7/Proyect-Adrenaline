import type { Song } from "../../audioPlayer/types/songsProps"


export type SongPickerProps = {
  songs: Song[]
  selectedSong: number
  isPlaying: boolean
  onSelectSong: (index: number) => void
}
