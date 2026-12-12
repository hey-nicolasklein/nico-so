# nico.so

<p align="center">
  <img src="public/assets/site-preview.png" alt="Screenshot of nico.so" width="800" />
</p>

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fhey-nicolasklein%2Fnico-so&env=SPOTIFY_REFRESH_TOKEN,SPOTIFY_CLIENT_SECRET,SPOTIFY_CLIENT_ID&envDescription=For%20the%20spotify%20connection%20to%20work%20you%20need%20to%20authenticate%20via%20a%20client_id%2C%20client_secret%20and%20refresh_token.%20Checkout%20the%20spotify%20docs%20to%20find%20out%20how%20to%20create%20them%20for%20your%20own%20account.&envLink=https%3A%2F%2Fdeveloper.spotify.com%2Fdocumentation%2Fgeneral%2Fguides%2Fauthorization%2Fcode-flow%2F)

> My personal website ✨

## Technology stack

-   **Styling:** [Tailwind CSS](https://tailwindcss.com/)
-   **Back-end:** [Next.js](https://nextjs.org/)
-   **Front-end:** [React](https://reactjs.org/)
-   **Animation:** [FramerMotion](https://www.framer.com/docs/animation/)
-   **Deployment:** [Vercel](https://vercel.com/)

## Running locally

1. Clone this repo:

```sh
$ git clone https://github.com/hey-nicolasklein/nico-so.git
```

2. Then go to the project's folder:

```sh
cd nico-so
```

3. Install all dependencies:

```sh
npm install
```

4. Optionally set up Spotify environment variables:

```sh
cp .env.example .env
```

The site content itself is static (see [Content](#content) below), so the only
environment variables are for the live Spotify "Music I love" row. See the
[Spotify docs](https://developer.spotify.com/documentation/web-api/concepts/authorization)
for how to obtain a `client_id`, `client_secret` and `refresh_token`. Without
them the app still builds; the music section is hidden.

5. Run locally:

```sh
npm run dev
```

## Content

The homepage uses the Next.js App Router. The Spotify endpoints remain under
`pages/api`. Edit the files in `data` to update the site.

- `photos.ts` lists the Instagram posts in the camera roll. Place the cover
  images in `public/assets/instagram/<post-code>.jpg` and mark one as the portrait.
  This is a local snapshot, so no Instagram account or API key is needed.
- `portfolio.ts` controls the stack order, visual formats and gallery filters. The Ergosign and BigData-Insider entries link to their original publications. The two film prints come from [Nicolas Klein Photography](https://nicolasklein.photography/).
- `cv.ts`, `skills.ts` and `socialLinks.ts` supply the bio and footer.

The homepage refreshes the Spotify selection at most once per day on request.

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## License

[MIT License](http://zenorocha.mit-license.org/) © Nicolas Klein

## Interactive desk

Select the orange asterisk beside my name to load the Three.js scene. Drag objects to move them, scroll or Shift-drag to rotate on the tabletop, and tap to inspect. In focus, swipe the book to switch volumes, tilt a print, or turn the impossible cube. Tap the record for Spotify playback, drag the needle to seek, and use the silver buttons to switch tracks. Use the grid or arrow keys to browse. Escape returns to the desk, then closes it. Matter.js handles collisions on the tabletop.

The frame holds nine web-sized prints from my 100 days of art. The impossible cube uses the mesh and camera orientation from my original Blender project. The [wood texture](https://polyhaven.com/a/wood_table_001) is from Poly Haven (CC0).

Each framed print has a grayscale depth map estimated offline with [Depth Anything V2 Small](https://huggingface.co/onnx-community/depth-anything-v2-small). The shader displaces a grid with the map and lights the surface in Clay mode. Day 100 includes three alternate Blender renders. Book covers come from Apple Books and TASCHEN. Use the Kindle’s side buttons to browse the three extra titles and its center button to open one. The reading order comes from [Penguin Random House](https://www.penguinrandomhouse.com/series/RRT/red-rising-series/).

The two camera cutouts below Camera roll are from [Fujifilm](https://www.fujifilm-x.com/global/products/cameras/x100v/) and [DJI](https://www.dji.com/osmo-action-4). The MacBook display and keyboard textures were extracted from the supplied front-view image.
