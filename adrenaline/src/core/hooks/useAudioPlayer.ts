import { useCallback, useEffect, useRef, useState } from "react"
import { songs } from "../types/songs"

export function useAudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const volumeTimeoutRef = useRef<number | null>(null)
  const [selectedSong, setSelectedSong] = useState(0)
  const [volume, setVolume] = useState(0.5)
  const [isMuted, setIsMuted] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [playbackError, setPlaybackError] = useState("")
  const [showVolumeValue, setShowVolumeValue] = useState(false)

  useEffect(() => {
    if (!audioRef.current) return
    audioRef.current.volume = volume
    audioRef.current.muted = isMuted
  }, [isMuted, volume])

  useEffect(() => {
    return () => {
      if (volumeTimeoutRef.current !== null) {
        window.clearTimeout(volumeTimeoutRef.current)
      }
    }
  }, [])

  const revealVolumeValue = useCallback(() => {
    setShowVolumeValue(true)

    if (volumeTimeoutRef.current !== null) {
      window.clearTimeout(volumeTimeoutRef.current)
    }
    // Keep the percentage visible briefly after each volume adjustment.
    volumeTimeoutRef.current = window.setTimeout(() => {
      setShowVolumeValue(false)
    }, 1200)
  }, [])

  const playSong = useCallback(async (index: number) => {
    const audio = audioRef.current

    if (!audio) return

    const songChanged = selectedSong !== index
    setSelectedSong(index)
    setPlaybackError("")

    if (songChanged || audio.readyState === 0) {
      audio.src = songs[index].src
      audio.load()
    }

    setIsPlaying(true)

    try {
      await audio.play()
    } catch {
      setPlaybackError("2 clicks to play the music")
      setIsPlaying(false)
    }
  }, [selectedSong])

  const togglePlayPause = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      return
    }

    const nextSong = songs[selectedSong]
    if (audio.src !== nextSong.src || audio.readyState === 0) {
      audio.src = nextSong.src
      audio.load()
    }

    void playSong(selectedSong)
  }, [isPlaying, playSong, selectedSong])


  const changeVolume = useCallback((nextVolume: number) => {
    setVolume(nextVolume)
    revealVolumeValue()

    if (audioRef.current) {
      audioRef.current.volume = nextVolume
    }
    if (nextVolume > 0) setIsMuted(false)
  }, [revealVolumeValue])


  const toggleMute = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return

    const nextMuted = !isMuted
    audio.muted = nextMuted
    setIsMuted(nextMuted)
    revealVolumeValue()
  }, [isMuted, revealVolumeValue])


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
