# FlowSetup

A responsive two-page React website for AI + FlutterFlow setup services. It builds to static files with Vite.

## Pages

- `/` — landing page with the main question and an AI-to-FlutterFlow setup graphic. The **Yes, set it up** button opens the plans page.
- `/plans` — Base ($300), Free Models ($500), and Pro ($5,000) packages, a model/feature comparison, setup process, FAQs, and subscription request forms.

## Run locally

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build for publishing

```powershell
npm run build
npm run preview
```

The production site is generated in `dist/` and can be hosted on any static host. Configure an SPA fallback to `index.html` so `/plans` works when opened directly. A `public/_redirects` file is included for hosts that support Netlify-style redirects.

## Before publishing

Replace `hello@yourdomain.com` in `src/config.js` with your real inbox.

Choosing a plan opens a short form. Submitting it opens the visitor's email application with a pre-filled subscription request; the static site does not store form data or take payment. Connect the plan buttons to your checkout provider if you want to accept online payments.

The site uses Google Fonts with system-font fallbacks. All other assets are local.
