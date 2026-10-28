import BackgroundSpectrum from "../background/backgroundSpectrum"
import SongPicker from "../components/SongPicker"
import VolumeControl from "../components/VolumeControl"
import VolumeControlKeys from "../components/VolumeControlKeys"
import { useAudioPlayer } from "../hooks/useAudioPlayer"
import { useKeyboardControls } from "../hooks/useKeyboardControls"
import KeyboardControls from "../keyboard/KeyboardControls"
import { songs } from "../types/songs"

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
      <audio
        ref={audioRef}
        src={songs[selectedSong].src}
        preload="metadata"
        onPlay={handlePlay}
        onPause={handlePause}
        onEnded={handlePause}
      />

      <section className="main-content" aria-label="Audio player">
        <SongPicker
          songs={songs}
          selectedSong={selectedSong}
          isPlaying={isPlaying}
          onSelectSong={(index) => void playSong(index)}
        />

        <BackgroundSpectrum activeKeys={keyboard.pressedKeys} />

        {playbackError && (
          <p className="player-error" role="alert">
            {playbackError}
          </p>
        )}

        <KeyboardControls
          keys={keyboard.keys}
          playKey={keyboard.playKey}
          pressedKeys={keyboard.pressedKeys}
        />

        <VolumeControl
          volume={volume}
          isMuted={isMuted}
          isPlaying={isPlaying}
          showVolumeValue={showVolumeValue}
          onVolumeChange={changeVolume}
          onMuteToggle={toggleMute}
          onPlayPauseToggle={togglePlayPause}
        />

        <VolumeControlKeys
          volume={keyboard.volume}
          onVolumeChange={keyboard.changeVolume}
        />
      </section>
    </>
  )
}

export default AudioPlayer
