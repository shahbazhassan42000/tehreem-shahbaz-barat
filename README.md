# Shahbaz & Tehreem: barat invitation

Next.js site. Needs Node 22 or newer (`nvm use` picks up `.nvmrc`).

    npm install
    npm run dev

- Names, date, venue and links: `src/lib/invite.ts`. If the date, time or venue changes, also update `public/barat.ics` and the `dates` in `googleCalendarUrl`.
- Song: `public/audio/barat.mp3`
- Artwork: `public/images`
- Link preview image: `src/app/opengraph-image.jpg`
