// Hooks
import { useState } from "react"

// Types
import type { SongPickerProps } from "../types/songPickerProps"


// Song component
function SongPicker({ songs, selectedSong, isPlaying, onSelectSong }: SongPickerProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)

  return (
    <div className={`song-picker${isCollapsed ? " is-collapsed" : ""}`}>
      
      {/* Songs */}
      <div className="song-picker__viewport" inert={isCollapsed}>
        <div className="song-picker__list" id="song-picker-list" aria-label="Choose a song">

          {songs.map((song, index) => (
            <button
              key={song.title}
              className={`song-cover ${selectedSong === index ? " is-selected" : ""}`}
              type="button"
              title={song.title}
              aria-label={`Play ${song.title}`}
              aria-pressed={selectedSong === index && isPlaying}
              onPointerDown={() => onSelectSong(index)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault()
                  onSelectSong(index)
                }
              }}
            >

              <img src={song.cover} alt={song.title} />
              
            </button>
          ))}

        </div>
      </div>
      
      {/* Name song */}
      <p
        className={`song-picker__now-playing${isPlaying ? " is-visible" : ""}`}
        aria-live="polite"
      >
        {songs[selectedSong]?.title ?? ""}
      </p>

      {/* Button slicer to show or occult the songs */}
      <button
        className="song-picker__toggle"
        type="button"
        aria-controls="song-picker-list"
        aria-expanded={!isCollapsed}
        aria-label={isCollapsed ? "Show song picker" : "Hide song picker"}
        onClick={() => setIsCollapsed((collapsed) => !collapsed)}
      >

        <span aria-hidden="true">{isCollapsed ? "⌄" : "⌃"}</span>

      </button>

    </div>
  )
}

export default SongPicker
