# Nafisa Boutique

A Vercel-ready Next.js site for Nafisa Boutique, featuring the seven sarees and gallery photos provided by the owner.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

1. Unzip `nafisa-boutique-vercel.zip`.
2. In a terminal, change into the extracted `nafisa-boutique-vercel` folder.
3. Run `npx vercel` and follow the prompts to sign in and create a project.
4. To publish the production deployment, run `npx vercel --prod`.

Vercel detects the Next.js framework and uses the `build` script in `package.json`.

The gallery and layout are the supplied design. Product text and photos are customized for Nafisa Boutique. The photos show front views only, so the gallery reuses each image when its back view is selected. Product prices, contact details, inventory, and checkout were not provided and are not invented here.
