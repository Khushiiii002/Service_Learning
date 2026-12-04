# Tech Stack

TypeScript / React Native / Expo SDK 58 / expo-print / expo-sharing / Jest / Node 22.

PDF flow: render worksheet to HTML/CSS, call `Print.printToFileAsync({ html })`, receive `{ uri }`, share with `expo-sharing`.
