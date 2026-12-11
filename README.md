# Fylo Landing Page

A responsive Fylo landing page built with HTML, Tailwind CSS, and Parcel. It includes a light/dark theme toggle, feature highlights, testimonials, and an early-access section.

## Requirements

- Node.js and npm

## Run locally

```bash
npm install
npm start
```

## Build

```bash
npm run build
```

The production-ready site is generated in `dist/`. The build command refreshes the Tailwind CSS output, clears the previous bundle, and then bundles the site with Parcel.

To rebuild Tailwind CSS while editing:

```bash
npm run watch:css
```

## Deploy with Surge

```bash
npx surge dist fylo-learning-page.surge.sh
```

This project was created for educational purposes and learning Tailwind CSS.
