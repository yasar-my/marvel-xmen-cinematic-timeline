# MARVEL × X-MEN Cinematic Universe

A premium React + Vite frontend based on the two supplied PDFs.

## Included

- React + Vite
- React Router
- Framer Motion
- Lucide React
- Cinematic dark UI with responsive breakpoints
- Sticky responsive navbar + search suggestions
- Home hero
- Marvel / X-Men split section
- Complete movie/series catalog from the supplied timeline
- Search + universe/type/category filters
- Movie details pages
- Character gallery
- Trailer modal ready for YouTube embed URLs
- Configurable download placeholders
- Interactive horizontal timeline
- Loading screen
- Error / empty states
- Mobile-friendly layout
- Centralized `src/data/movies.js`

## Source

The project follows the supplied developer prompt and timeline PDF. The timeline PDF says the MCU and legacy Fox X-Men continuities should be kept distinct, with Deadpool & Wolverine represented as a multiverse crossover. It also lists Avengers: Doomsday for December 18, 2026 and Secret Wars for December 17, 2027.

## Run

```bash
npm install
npm run dev
```

Then open the Vite local URL.

## Add real trailers

Edit `src/data/movies.js` and set a YouTube embed URL in `trailerUrl`, for example:

`https://www.youtube.com/embed/VIDEO_ID`

The UI intentionally does not download or host copyrighted trailers.

## Download links

`downloadUrl` values are development placeholders. Replace them only with legally authorized sources.

## Images

The starter uses generated placeholder image URLs so the project works immediately without bundling copyrighted movie artwork. Replace `poster` and `backdrop` values with assets you are licensed to use.

## Build

```bash
npm run build
```

Fan-made educational/demo project. Marvel, X-Men, characters, logos and related properties belong to their respective owners.
