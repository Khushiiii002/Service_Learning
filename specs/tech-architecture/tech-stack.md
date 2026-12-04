# Tech Stack

TypeScript / React Native 0.88 / React 19 / Expo SDK 58 / expo-print / expo-sharing / Jest / Node 22.

Align versions with `bunx expo install --check`. Android bundling verified; bundle endpoint returns HTTP 200.

PDF flow: render worksheet to HTML/CSS, call `Print.printToFileAsync({ html })`, receive `{ uri }`, share with `expo-sharing`.
