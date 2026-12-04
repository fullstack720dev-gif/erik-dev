# Brandon Ma — Portfolio

Personal site built with Next.js, Tailwind CSS and Motion, exported as a static site and deployed on Netlify.

## Edit content

All copy lives in `src/content/site.ts` (name, intro, career journey, selected work, contact links).
The photo is `public/profile.jpg`.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static output in ./out
```

Netlify settings are in `netlify.toml` (build `npm run build`, publish `out`).
