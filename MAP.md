# Adrenaline project map and roadmap

Adrenaline is a React and TypeScript browser music experience. The application is housed in `adrenaline/`; the repository root contains its main documentation and license. This document maps the current code and lists a proposed roadmap. Roadmap items are suggestions, not promises or features already implemented.

## Repository layout

```text
.
├── LICENSE.md                     Repository software license
├── MAP.md                         Architecture map and roadmap
├── README.md                      Project overview and contributor guide
└── adrenaline/                    Vite application and npm project
    ├── .gitignore                 Ignore rules (dependencies, build output, local files)
    ├── README.md                  Pointer to the repository guide
    ├── package.json               Dependencies and npm scripts
    ├── package-lock.json          Exact npm dependency lockfile
    ├── index.html                 Vite HTML entry point
    ├── vite.config.ts             Vite and React plugin setup
    ├── eslint.config.js           ESLint configuration
    ├── tsconfig.json              TypeScript project references
    ├── tsconfig.app.json          Browser application TypeScript settings
    ├── tsconfig.node.json         Node/Vite configuration TypeScript settings
    └── src/
        ├── App.tsx                App shell, loader, terms gate, legal view
        ├── main.tsx               React mount, router provider, global styles
        ├── assets/                Bundled media and fonts
        ├── core/                  Audio player and reusable playback controls
        ├── pages/                 Page-level UI and supporting types
        └── styles/                Sass entry point and component styles
```

## Application source

### `adrenaline/src/`

- **`App.tsx`** — Coordinates the timed initial loader, terms acceptance stored in local storage, legal content view, and main app shell.
- **`main.tsx`** — Mounts React in `index.html`, wraps the app in `StrictMode` and `BrowserRouter`, and imports the Sass entry point.

### `adrenaline/src/core/`

The reusable audio experience is divided by responsibility:

- **`audioPlayer/AudioPlayer.tsx`** — Combines song selection, audio playback, spectrum background, keyboard, and volume controls.
- **`audioSpectrum/audioSpectrum.tsx`** — Renders the activity bars for the keyboard sound visualization.
- **`background/backgroundSpectrum.tsx`** — Places the spectrum visualization behind the player.
- **`components/SongPicker.tsx`** — Selects a bundled track or the online radio stream and can collapse the picker.
- **`components/VolumeControl.tsx`** — Controls the music track's volume, mute state, and play/pause.
- **`components/VolumeControlKeys.tsx`** — Controls keyboard sample volume separately.
- **`hooks/useAudioPlayer.ts`** — Owns track selection, HTML audio playback, volume, mute, and playback error state.
- **`hooks/useKeyboardControls.ts`** — Maps physical keys to samples, tracks pressed keys, and controls sample volume.
- **`keyboard/KeyboardControls.tsx`** — Renders clickable on-screen keys with active-state feedback.
- **`types/audioSprectrumProps.ts`**, **`types/backgroundProps.ts`**, **`types/keyboardControlsProps.ts`**, **`types/songPickerProps.ts`**, **`types/songs.ts`**, **`types/voluemeControlKeysProps.ts`**, **`types/volumeControlProps.ts`** — Shared core prop and song types, plus the current song catalog. Existing filenames with spelling errors are retained as-is.

### `adrenaline/src/pages/`

- **`components/Cookies.tsx`** — Shows an accept/reject preference notice and saves the choice in local storage.
- **`components/FallingFlowers.tsx`** — Decorative falling-flower visual shared by the loader and main experience.
- **`defaultLoad/loader.tsx`** — Animated initial loading screen.
- **`footer/Footer.tsx`** — Footer with a terms link and current-year notice.
- **`goCore/goCore.tsx`** — Terms and use acceptance screen.
- **`header/Header.tsx`** — Branded application header.
- **`legal/LegalPage.tsx`** — Displays the selected legal content.
- **`main/main.tsx`** — Assembles the falling-flower decoration, audio player, and preference notice.
- **`types/goCore.ts`**, **`types/legalProps.ts`** — Page prop types and the current legal copy.

### `adrenaline/src/assets/`

- **`audio/A/`** — Ten samples, `A1.mp3` through `A10.mp3`, used by the physical/on-screen keyboard.
- **`audio/AB1/`** and **`audio/AB2/`** — Additional note and transition samples.
- **`audio/B/`** — Fat Beat samples and edits.
- **`audio/Beats/`** — Five beat samples, `Beat1.mp3` through `Beat5.mp3`.
- **`audio/C/`** — Ten samples, `C1.mp3` through `C10.mp3`.
- **`audio/songs/`** — Three bundled instrumental tracks. The radio entry points to a remote stream rather than a local audio file.
- **`fonts/default/`** — Raleway font files and weights used by the UI.
- **`image/`** — Song covers, logo artwork, cookie art, and flower/leaves decorations.

### `adrenaline/src/styles/`

- **`main.scss`** — Sass entry point and global rendering defaults.
- **`imports.scss`** — Imports shared variables and page/core style groups.
- **`colors.scss`**, **`fonts.scss`** — Shared color and typography definitions.
- **`core/_index.scss`** and subfolders — Styles for the player, spectrum, background, song picker, volume controls, and keyboard.
- **`pages/_index.scss`** and subfolders — Styles for the loader, header, footer, legal/consent views, main page, cookie notice, and falling flowers.
- **`main.css`**, **`main.css.map`** — Checked-in CSS and source map present in the project; the app entry imports `main.scss`.

## Runtime flow

1. Vite serves `index.html`, which loads `src/main.tsx`.
2. React mounts `App` inside a browser router.
3. `App` displays the animated loader, then routes the user based on the saved terms acceptance status.
4. Users who have not accepted both agreements see the terms gate and can open legal content; accepted state is saved in local storage.
5. The main shell renders the audio player, header, footer, flower decoration, and cookie preference notice.
6. `AudioPlayer` manages music and sample playback using the hooks in `core/hooks/`; the keyboard activity is reflected in the background visualization.

## Build and quality checks

Run commands from `adrenaline/`:

```bash
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

`npm run build` runs the TypeScript build before Vite creates the static production bundle in `adrenaline/dist/`. `npm run preview` serves that bundle locally. No automated test script is currently configured.

## Roadmap

### Near term

- Add focused automated tests for audio selection/playback state, keyboard mappings, and consent persistence.
- Verify responsive layouts and keyboard/screen-reader access across the player, consent screens, and legal content.
- Audit media permissions and attribution, including bundled audio, covers, fonts, and the remote radio stream.

### Later

- Make the keyboard sample bank configurable and document how to add or replace samples.
- Improve playback status and recovery behavior for unavailable tracks or an offline radio stream.
- Add a documented deployment workflow for the static Vite build.
