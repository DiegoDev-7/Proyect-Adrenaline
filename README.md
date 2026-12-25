![Adrenaline Logo](./adrenaline/src/assets/image/catAnimalWhite.png)

# Adrenaline

Adrenaline is a browser-based music and keyboard sound experience built with React and TypeScript. Choose a track or online radio stream, play notes with the on-screen or physical keyboard, and adjust music and keyboard volumes independently. A custom visual theme, animated loader, falling flowers, and consent screens complete the experience.

The application source and npm project are in [`adrenaline/`](./adrenaline/). This repository-level README is the main guide; [`MAP.md`](./MAP.md) documents the project structure and proposed roadmap.

## What you can do

- Choose from the bundled instrumental tracks or the available online radio stream.
- Play ten keyboard samples with the on-screen keys or the physical **A**, **S**, **D**, **F**, **G**, **H**, **J**, **K**, **L**, and **Ñ** keys. The **N** key is also mapped to the last sample.
- Control track playback, track volume, and mute state independently from keyboard-sample volume.
- View the currently selected track and see keyboard activity reflected in the visual background.
- Review the terms and usage information and save acceptance in the browser.
- Accept or reject the optional preference notice; the choice is stored locally on the device.

Audio playback is subject to browser autoplay rules. Start playback with an explicit user action if the browser blocks it. The radio stream requires an internet connection and availability of its remote provider.

## Requirements

- Node.js and npm versions compatible with the Vite version specified in [`adrenaline/package.json`](./adrenaline/package.json).
- A modern browser with JavaScript and audio playback enabled.

There is no package manifest at the repository root. Run npm commands from the `adrenaline/` directory.

## Getting started

```bash
cd adrenaline
npm ci
npm run dev
```

Open the local URL printed by Vite. To stop the development server, press `Ctrl+C` in its terminal.

If you change dependencies and update the lockfile, use `npm install` to update the installation and lockfile together. For a normal reproducible setup, prefer `npm ci`.

## Development commands

Run these commands from `adrenaline/`:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with hot module replacement. |
| `npm run build` | Run the TypeScript project build, then create the production bundle in `adrenaline/dist/`. |
| `npm run preview` | Serve the already-built production bundle locally for a final check. Run `npm run build` first. |
| `npm run lint` | Run ESLint on the application project. |

There is currently no test script configured in `package.json`.

## Building and previewing

Create a production build and serve it locally:

```bash
cd adrenaline
npm ci
npm run build
npm run preview
```

Vite writes the deployable static site to `adrenaline/dist/`. Deploy the contents of that directory using a static host configured to serve the app's entry page and assets. The generated `dist/` directory is ignored by Git; it is build output, not source.

## Project structure

```text
.
├── LICENSE.md
├── MAP.md
├── README.md
└── adrenaline/
    ├── package.json
    ├── package-lock.json
    ├── index.html
    ├── vite.config.ts
    ├── eslint.config.js
    ├── tsconfig*.json
    └── src/
        ├── App.tsx
        ├── main.tsx
        ├── assets/
        ├── core/
        ├── pages/
        └── styles/
```

For the detailed file-by-file map, see [`MAP.md`](./MAP.md).

## Working on the project

- The app shell, initial loading sequence, saved terms acceptance, and page selection are coordinated in [`adrenaline/src/App.tsx`](./adrenaline/src/App.tsx).
- The audio player, song list, keyboard sounds, and related controls live under `adrenaline/src/core/`. Add or update track metadata and cover art in `core/types/songs.ts`; keyboard-to-sample mappings are in `core/hooks/useKeyboardControls.ts`.
- Page-level components live under `adrenaline/src/pages/`; shared visual styles are organized into matching page and core folders under `adrenaline/src/styles/`.
- Imported images, fonts, bundled music, and keyboard samples are in `adrenaline/src/assets/`. Keep asset references in source in sync when adding, removing, or renaming files.
- Before submitting changes, run `npm run lint` and `npm run build` from `adrenaline/`. Check audio playback in a browser, since browser permissions and remote radio availability cannot be fully checked by a build.

## License and media

See [`LICENSE.md`](./LICENSE.md) for the repository license. Music and other media may have rights holders separate from the software license; review the applicable permissions before redistributing or using those assets outside this project.
