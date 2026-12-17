# Deovolante Media — React website

This project contains seven pages, a fallback page for unknown URLs and shared React components. The homepage keeps its full set of sections. The main menu also opens dedicated pages.

## Start in VS Code on Windows

1. Extract the ZIP once with **Extract All**. Use a new directory so the previous version stays intact.
2. In VS Code, choose **File > Open Folder**. Select the folder where you see package.json, package-lock.json, public and src together.
3. Open **Terminal > New Terminal**. Use Node.js 22.12+ or Node.js 24 with npm. Run these commands in order.

```powershell
node --version
npm ci
npm run dev
```

Wait for npm ci to finish and for the PowerShell prompt to return before running npm run dev. Open the Local address printed by Vite, usually http://localhost:5173/. Use Ctrl+C to stop it. For subsequent sessions, run npm run dev.

If the project is already open in VS Code and package.json is visible at the top level, skip extraction and directory changes. Run **Test-Path .\package.json** to check. A result of True means you are in the right folder. The project runs through Vite. VS Code Live Server and double-clicking index.html will not compile JSX.

## Page files

| Browser path | Edit here |
| --- | --- |
| / | src/pages/Home.jsx |
| /about/ | src/pages/About.jsx |
| /services/ | src/pages/Services.jsx |
| /industries/ | src/pages/Industries.jsx |
| /our-approach/ | src/pages/OurApproach.jsx |
| /work-with-us/ | src/pages/WorkWithUs.jsx |
| /contact/ | src/pages/Contact.jsx |
| Unknown URL in the app | src/pages/NotFound.jsx |

## Shared code

| What to change | File or directory |
| --- | --- |
| Desktop and mobile menus | src/components/Header.jsx |
| Footer | src/components/Footer.jsx |
| Logo in both locations | src/components/Brand.jsx |
| Layout shared by all routes | src/layouts/MainLayout.jsx |
| React Router routes | src/App.jsx |
| Hero, platform strip and each reusable section | src/sections/ |
| Service, industry, plan and contact text | src/data/content.js |
| Titles, descriptions and URLs used by the production build | src/data/pages.js |
| Section styles, header, footer and responsive rules | src/styles/ |
| Local images | public/images/ |
| Form handling | src/sections/ContactSection.jsx |

To add a new page, create a component inside src/pages/, register its route inside src/App.jsx, add its path and metadata to src/data/pages.js and link to it from the header or footer. The shared layout renders the page in its Outlet. To change the order of sections on the homepage, edit src/pages/Home.jsx. Changes to a shared section appear wherever it is used.

## Build and preview

```powershell
npm run check
npm run preview
```

The check command runs npm run build and checks all seven HTML pages for a shared header and footer, valid links, titles, form fields and local assets. The preview URL is usually http://localhost:4173/. Upload the contents of dist/ at the web root on a static host that serves index.html in each directory. Each route has its own HTML file so it can be opened directly or refreshed.

When changing contact details, update the organisation data in index.html too. The clock uses Europe/London time.

## Enquiries

The existing site at https://deovolante.com/ uses Formspree. This build defaults to the same public endpoint. A valid submission goes to that service. Booking a strategy call submits a request for follow-up and does not reserve a calendar slot.

To use a separate form for testing, create .env.local in the project root and replace the example ID with your own public Formspree form ID.

```dotenv
VITE_FORM_ENDPOINT=https://formspree.io/f/YOUR_FORM_ID
```

Restart Vite after changes and rebuild before deploying. VITE_ variables are public. Keep private keys out of the frontend. No live enquiry was sent during development. Confirm the receiving inbox and any domain restrictions in Formspree before the production launch.

## Visual sources

The brand mark, positioning, service range and published contact details are based on [Deovolante Media](https://deovolante.com/). The billboard and studio photos are AI-generated creative illustrations. They do not document an actual campaign or identify the agency’s staff. The platform logos identify advertising channels.

DM Sans and Instrument Serif are packaged locally through Fontsource. Icons use Lucide and Simple Icons. The following editorial photos were sourced from [Unsplash](https://unsplash.com/license) and converted to WebP.

- [hospitality.webp](https://images.unsplash.com/photo-1517248135467-4c7edcad34c4)
- [retail.webp](https://images.unsplash.com/photo-1441986300917-64674bd600d8)
- [health.webp](https://images.unsplash.com/photo-1545205597-3d9d02c29597)
- [enterprise.webp](https://images.unsplash.com/photo-1497366754035-f200968a6e72)
- [property.webp](https://images.unsplash.com/photo-1600607687920-4e2a09cf159d)
- [professional.webp](https://images.unsplash.com/photo-1521737711867-e3b97375f902)
- [london.webp](https://images.unsplash.com/photo-1513635269975-59663e0ac1ad)
