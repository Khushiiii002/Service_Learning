# Tech Stack

TypeScript / React Native 0.88 / React 19 / Expo SDK 58 / expo-print / expo-sharing / Jest / Node 22.

Align versions with `bunx expo install --check`. Android bundling verified; bundle endpoint returns HTTP 200.

PDF flow: render worksheet to HTML/CSS, call `Print.printToFileAsync({ html, base64: true })`, write the base64 payload via `expo-file-system/legacy` into the scoped cache directory (Expo Go sandbox — see BUG-002), then share that URI with `expo-sharing`.
