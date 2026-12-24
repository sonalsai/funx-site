# FunX website

The page that introduces FunX and gives people the app. React + Vite; the build is plain static files.

## Run and build

```sh
npm ci            # install the exact versions in package-lock.json
npm run dev       # local preview while editing
npm test          # checks how the newest release is read
npm run build     # writes the site to dist/
```

Any static host can serve `dist/`. Vercel recognises Vite by itself, with nothing to set up.

## Publish a new version of the app

1. In the FunX project, raise both numbers of `version` in `pubspec.yaml` (`1.0.0+1` becomes `1.0.1+2`).
   Android refuses an update whose last number did not go up.
2. There, run `zsh tool/release.sh`. It makes `build/FunX-<version>.apk` and prints its checksum.
3. Create a release here with that file:

   ```sh
   gh release create v1.0.1 ../FunX/build/FunX-1.0.1.apk --title "FunX 1.0.1" --notes "What is new"
   ```

The download buttons find the newest release by themselves (`src/download.js`). The page needs no change.
Everybody in a room needs a version that fits the others, so say in the notes when all must update.

The names in the pictures are made up.

## Copyright

© 2026 FunX. All rights reserved. This repository is public so that people can download the app. No licence is
given to copy or reuse the code, logo or pictures. The fonts are Lilita One and Baloo 2, under the SIL Open Font
License (`src/fonts/`).
