// Hooks
import { useAudioPlayer } from "../hooks/useAudioPlayer"
import { useKeyboardControls } from "../hooks/useKeyboardControls"

// Components
import SongPicker from "../components/SongPicker"
import SelectedSong from "../components/SelectedSong"
import VolumeControl from "../components/VolumeControl"
import VolumeControlKeys from "../components/VolumeControlKeys"

// System Core
import BackgroundSpectrum from "../background/backgroundSpectrum"
import KeyboardControls from "../keyboard/KeyboardControls"

// Types
import { songs } from "./songs"


// Audio component
function AudioPlayer() {
  const keyboard = useKeyboardControls()
  const {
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
  } = useAudioPlayer()

  return (
    <>
      {/* Catch audio */}
      <audio
        ref={audioRef}
        src={songs[selectedSong].src}
        preload="metadata"
        onPlay={handlePlay}
        onPause={handlePause}
        onEnded={handlePause}
      />

      <section className="main-content" aria-label="Audio player">

        {/* Select keyboard sound bank */}
        <SelectedSong
          selectedBank={keyboard.selectedSoundBank}
          onBankChange={keyboard.changeSoundBank}
        />

        {/* Select song */}
        <SongPicker
          songs={songs}
          selectedSong={selectedSong}
          isPlaying={isPlaying}
          onSelectSong={(index) => void playSong(index)}
        />

        {/* Spectrum */}
        <BackgroundSpectrum activeKeys={keyboard.pressedKeys} />

        {/* Get Error if we don't get a song or if we need click to times to play song */}
        {playbackError && (
          <p className="player-error" role="alert">
            {playbackError}
          </p>
        )}

        {/* Keyboard keys */}
        <KeyboardControls
          keys={keyboard.keys}
          playKey={keyboard.playKey}
          pressedKeys={keyboard.pressedKeys}
        />

        {/* Volume songs */}
        <VolumeControl
          volume={volume}
          isMuted={isMuted}
          isPlaying={isPlaying}
          showVolumeValue={showVolumeValue}
          onVolumeChange={changeVolume}
          onMuteToggle={toggleMute}
          onPlayPauseToggle={togglePlayPause}
        />

        {/* Volume keys */}
        <VolumeControlKeys
          volume={keyboard.volume}
          onVolumeChange={keyboard.changeVolume}
        />

      </section>
    </>
  )
}

export default AudioPlayer
