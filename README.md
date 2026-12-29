# Royal Wedding Invitation

A static, mobile-first wedding invitation starter built with React, TypeScript and Vite.

## Requirements

- Node.js 20 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Customize the invitation

Edit `src/data/wedding.config.ts`:

- Couple names and introduction
- Family invitation wording
- Wedding date and venue
- Event schedule
- WhatsApp number
- Gallery image URLs
- Theme colors

Use a WhatsApp number in international format with digits only (country code included, no `+`, spaces or dashes).

The current music control is intentionally a placeholder. No audio starts automatically. Add an audio file and a user-controlled audio player only if the couple wants music.

## Build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Deploy to Cloudflare Pages

1. Push this project to a GitHub repository.
2. In Cloudflare, open Workers & Pages and create a Pages project.
3. Connect the GitHub repository.
4. Set the build command to `npm run build`.
5. Set the build output directory to `dist`.
6. Deploy.

This is a static site. WhatsApp RSVP opens a pre-filled chat; it does not store guest responses.

## Deploy to GitHub Pages

For a project site hosted at `https://<username>.github.io/<repo>/`, set Vite's `base` in `vite.config.ts` to `"/<repo>/"` before building. For a custom domain or user site, `/` is normally correct.

You can use GitHub Actions to build `dist` and publish it using the Pages artifact/deployment actions.

## Before publishing

- Replace the sample couple names, dates, family details and venue.
- Replace sample gallery images with photos you have permission to use.
- Verify all event dates, map links and WhatsApp number.
- Add a favicon and social sharing image.
- Test on iOS and Android screen sizes.
- Check contrast, keyboard navigation and reduced-motion behavior.
