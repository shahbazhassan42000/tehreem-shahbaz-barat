# Shahbaz & Tehreem: barat invitation

Next.js site. Needs Node 22 or newer (`nvm use` picks up `.nvmrc`).

    npm install
    npm run dev

- Names, date, venue and links: `src/lib/invite.ts`. If the date, time or venue changes, also update both `.ics` files in `public` and the `dates` in `googleCalendarUrl`.
- Two editions, set in `editions` in the same file: `/` (bride's family contact) and `/groom` (groom's family contacts, plus the departure).
- Song: `public/audio/barat.mp3`
- Artwork: `public/images`
- Link preview image: `src/app/opengraph-image.jpg`
