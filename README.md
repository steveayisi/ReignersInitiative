# Reigners Initiative Website

NGO website built with React + Vite.

## Local development

- Install dependencies: `npm install`
- Start dev server: `npm run dev`
- Build production files: `npm run build`

## Netlify hosting

This project is already configured for Netlify via [netlify.toml](netlify.toml).

1. Push this project to GitHub.
2. In Netlify, click **Add new site** → **Import an existing project**.
3. Select your GitHub repository.
4. Deploy (Netlify will use:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Node version: `22.12.0`)

After deploy, Netlify will give you a live URL.

## Support Form Submissions

The `Get Involved` support form is wired to Netlify Forms.

- Form name: `support`
- Submission destination: Netlify dashboard -> `Forms`

If you change input names in `src/App.jsx`, also update the hidden form blueprint in `index.html` so Netlify keeps detecting the form fields correctly.

## Content structure

The site is organized as an organization homepage: About, Program Areas,
Community Stories, Get Involved, and Contact. Keep program descriptions and
impact claims grounded in confirmed activities and results. Add a separate
program directory when there are multiple named, ongoing programs with enough
verified information to describe each one.
