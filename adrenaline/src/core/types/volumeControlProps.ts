export type VolumeControlProps = {
  volume: number
  isMuted: boolean
  isPlaying: boolean
  showVolumeValue: boolean
  onVolumeChange: (volume: number) => void
  onMuteToggle: () => void
  onPlayPauseToggle: () => void
}
