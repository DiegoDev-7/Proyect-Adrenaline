// Hooks
import { useCallback, useEffect, useRef, useState } from "react"

// Types
import { songs } from "../audioPlayer/songs"


// Hook audio player for the songs
export function useAudioPlayer() {
  // Reference to the HTML audio element
  const audioRef = useRef<HTMLAudioElement>(null)

  // Reference to the volume timeout ID
  const volumeTimeoutRef = useRef<number | null>(null)

  // Index of the currently selected song
  const [selectedSong, setSelectedSong] = useState(0)

  // Configuration control audio
  const [volume, setVolume] = useState(0.5)
  const [isMuted, setIsMuted] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [playbackError, setPlaybackError] = useState("")
  const [showVolumeValue, setShowVolumeValue] = useState(false)


  // Sync the audio element's volume and muted state with React state
  useEffect(() => {
    if (!audioRef.current) return

    audioRef.current.volume = volume
    audioRef.current.muted = isMuted
  }, [isMuted, volume])


  // Clear the volume timeout when the component unmounts
  useEffect(() => {
    return () => {
      if (volumeTimeoutRef.current !== null) {
        window.clearTimeout(volumeTimeoutRef.current)
      }
    }
  }, [])


  // Show the volume value temporarily after a volume adjustment
  const revealVolumeValue = useCallback(() => {
    setShowVolumeValue(true)

    // Reset the previous timeout before starting a new one
    if (volumeTimeoutRef.current !== null) {
      window.clearTimeout(volumeTimeoutRef.current)
    }
    // Keep the percentage visible briefly after each volume adjustment.
    volumeTimeoutRef.current = window.setTimeout(() => {
      setShowVolumeValue(false)
    }, 1200)
  }, [])


  // Load and play the selected song, handling playback errors
  const playSong = useCallback(async (index: number) => {
    const audio = audioRef.current

    if (!audio) return


    // Check whether the selected song has changed
    const songChanged = selectedSong !== index

    setSelectedSong(index)
    setPlaybackError("")

    // Load the new audio source when the song changes or audio is not initialized
    if (songChanged || audio.readyState === 0) {
      audio.src = songs[index].src
      audio.load()
    }

    // Update the playback state before attempting to play
    setIsPlaying(true)


    try {

      await audio.play()

    } catch {
      
      setPlaybackError("2 clicks to play the music")

      setIsPlaying(false)

    }
  }, [selectedSong])


  // Toggle playback between playing and paused states
  const togglePlayPause = useCallback(() => {
    const audio = audioRef.current

    if (!audio) return

    // Pause playback if the audio is currently playing
    if (isPlaying) {
      audio.pause()
      return
    }

    const nextSong = songs[selectedSong]

    // Load the selected song if its source differs or audio is not initialized
    if (audio.src !== nextSong.src || audio.readyState === 0) {
      audio.src = nextSong.src
      audio.load()
    }

    // Start playback of the selected song
    void playSong(selectedSong)
  }, [isPlaying, playSong, selectedSong])


  // Update the volume level and synchronize the audio element
  const changeVolume = useCallback((nextVolume: number) => {
    setVolume(nextVolume)
    revealVolumeValue()

    // Apply the new volume directly to the audio element
    if (audioRef.current) {
      audioRef.current.volume = nextVolume
    }

    // Unmute the audio when the volume is increased above zero
    if (nextVolume > 0) setIsMuted(false)
  }, [revealVolumeValue])


  // Toggle the muted state of the audio element
  const toggleMute = useCallback(() => {
    const audio = audioRef.current

    if (!audio) return

    // Calculate and apply the next muted state
    const nextMuted = !isMuted

    audio.muted = nextMuted
    setIsMuted(nextMuted)

    // Reveal the volume value after toggling mute
    revealVolumeValue()
  }, [isMuted, revealVolumeValue])


  // Update the playback state when audio starts playing or paused
  const handlePlay = useCallback(() => setIsPlaying(true), [])
  const handlePause = useCallback(() => setIsPlaying(false), [])
  

  return {
    audioRef,
    changeVolume,
    handlePause,
    handlePlay,
    isMuted,
    isPlaying,
    playSong,
    playbackError,
    selectedSong,
    showVolumeValue,
    toggleMute,
    togglePlayPause,
    volume,
  }
}
