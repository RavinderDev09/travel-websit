# Weekend Notes — Udaipur

A two-day city guide built with React 19 and plain CSS. esbuild bundles App.jsx for server-side rendering at build time. React renders the guide into template.html and hydrates it in the browser through client.jsx. GSAP and ScrollTrigger load from jsDelivr for optional animations. The guide remains readable without JavaScript.

## Local development

Use Node.js 22 or newer with npm.

1. Run `npm install` to install dependencies.
2. Run `npm run dev` and visit http://127.0.0.1:5173/. This builds once before serving. Run the build again after editing JSX, the template or motion.js, then reload.
3. Run `npm run build` to regenerate index.html and script.js. Edit their source files directly and commit the regenerated outputs.

## Deployment

On Vercel use the Other preset and `npm run build`. vercel.json sets the output directory to the project root. For another static host, publish index.html, script.js, styles.css and images/ together.

Set SITE_URL to the public site URL with a trailing slash for absolute social preview images. The build falls back to VERCEL_PROJECT_PRODUCTION_URL or VERCEL_URL, then a relative path for local previews.

## Photography

These Wikimedia Commons photographs were optimised for the web and are shared under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

- [City Palace from the lake](https://commons.wikimedia.org/wiki/File:City_Palace_Udaipur_View_from_Lake.jpg) by Praroop Bhatt
- [City Palace courtyard](https://commons.wikimedia.org/wiki/File:City_Palace_Courtyards.jpg) by Bhumisarkar3402
- [Lake Pichola boat ride](https://commons.wikimedia.org/wiki/File:Boat_ride_on_Lake_Pichola,_Udaipur.jpg) by Puru.singh96
- [Sajjangarh at dusk](https://commons.wikimedia.org/wiki/File:Sajjangarh_Monsoon_Palace_at_dusk,_Udaipur,_Rajasthan,_India.jpg) by UnpetitproleX
