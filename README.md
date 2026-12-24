# FunX website

The page that introduces FunX and gives people the app. React + Vite, hosted on Vercel.

## Run and build

```sh
npm ci            # install the exact versions in package-lock.json
npm run dev       # local preview while editing
npm run build     # writes the site to dist/
```

## Put it online

```sh
npx vercel@latest --prod
```

The first time it asks you to sign in and to name the project. After that it only uploads. The free plan takes
100 MB for each upload and 100 GB of downloads a month, about 2,900 downloads of the app.

## Publish a new version of the app

1. In the FunX project, raise both numbers of `version` in `pubspec.yaml` (`1.0.0+1` becomes `1.0.1+2`).
   Android refuses an update whose last number did not go up.
2. There, run `zsh tool/release.sh`. It makes `build/FunX-<version>.apk`, signed with your key.
3. Here, put that file in `public/` in place of the old one, and put the site online again.

The page takes the version and the size from the file. The build stops if there isn't exactly one.

The names in the pictures are made up.

## Copyright

© 2026 FunX. All rights reserved. The fonts are Lilita One and Baloo 2, under the SIL Open Font License
(`src/fonts/`).
