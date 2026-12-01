# آناتومی سه‌بعدی

A Persian, right-to-left anatomy explorer built with React, Vite, and `open-anatomy-3d`. The interface follows the supplied mobile references and adapts to desktop screens.

## Development

```sh
npm install
npm run dev
```

## Production

```sh
npm run build
npm run preview
```

## Features

- Male and female anatomy models, served locally from the installed package.
- Persian and English structure search, keyboard navigation, and Persian labels for all 147 catalog entries.
- Use the left/right arrows to rotate and the up/down arrows to shift the focus vertically. Touch gestures only zoom: pinch over an area to zoom into it. On desktop, drag to rotate or scroll to zoom.
- The detailed inspection panel toggles seven body systems and provides zoom and reset controls.
- Selecting a structure opens a modal bottom sheet with its actual 3D mesh and a short Persian description. Drag the preview to rotate it.
- Activity history, a study checklist, and a profile name are stored in this browser using local storage.
- Online chat has an explicit unavailable state; no messaging service is configured.

## Files

- `src/App.jsx`: app shell, search, details sheet, navigation, and local study features.
- `src/BodyMap.jsx`: interactive body scene and isolated structure previews.
- `src/anatomy.js`: Persian catalog names, search normalization, and descriptions.
- `src/styles.css`: responsive styling and locally hosted Vazirmatn typography.

The app requires a WebGL-capable browser. Model files and fonts are bundled with the application, so runtime CDN access is unnecessary. This is an educational viewer, not a diagnostic tool.

## Credits

The full `ATTRIBUTION` export from `open-anatomy-3d` is displayed in the Profile view. Models and catalog are CC BY 4.0; package code is MIT. See the [package documentation](https://github.com/MervinR07/open-anatomy-3d) for source attribution and licensing.

Vazirmatn is distributed under the SIL Open Font License; the license is included at `public/fonts/OFL.txt`.
