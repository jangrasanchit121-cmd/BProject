# "This Is You" - Configuration

This is a cinematic birthday experience. To make it work, you need to add your personal media files.

## 1. Audio
Place the following files in the `public/audio/` folder (you may need to create it):

- `lavie.mp3`: The main background song ("La vie en rose").
- `naina.mp3`: The special song for the eyes section ("Tere Naina").

**Note:** If these files are missing, the experience will work visually but without sound.

## 2. Images
Open `src/App.jsx` and replace the `PLACEHOLDER_...` constants with your own image URLs or import local images.

## 3. Customize Text
Edit the text in `src/App.jsx` to match your personal relationship details.

## Running the App
1. Open a terminal in this folder.
2. Run `npm install` (if you haven't yet).
3. Run `npm run dev`.
4. Open the link (usually http://localhost:5173) on your phone (or developer mode mobile view).
