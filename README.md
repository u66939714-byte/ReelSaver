# ReelSaver - Premium Instagram Reels Downloader

ReelSaver is a modern, high-fidelity responsive web application designed for downloading public Instagram Reels and video content with speed, safety, and visual style. Inspired by professional, high-performance SaaS designs, this application provides an intuitive single-view interface crafted beautifully on the "Sophisticated Dark" aesthetic.

---

## 🌟 Key Features

1. **Downloader Engine**:
   - Smart links validation for all regular, shareable, and direct Instagram video links.
   - Live scraping architecture (safely handles rate limit exceptions and provides full-resolution simulation models for local testing environments).
   - High-fidelity preview cards with video thumbnail, title, estimated files sizes, and download resolution pickers (1080p, 720p, 360p).
   - Dynamic Clipboard "Paste" integration.

2. **Sophisticated Dark Visuals**:
   - Generous negative space paired with sleek modern card components.
   - Purple + Cyan gradient glows, translucent glassmorphism surfaces, and active indicator highlights.
   - Fluid typography (Inter) paired with monospace resolution metadata indicators (JetBrains Mono).
   - Fully optimized for responsive viewing on smartphones, tablets, and desktop displays.

3. **Rate Limiting & Security Filters**:
   - Built-in in-memory node-rate-limiter to protect endpoints from automated crawlers.
   - Clean, lightweight, dependency-safe processing.

4. **Detailed Explainer, Features & FAQ Sections**:
   - Staggered entry transitions, smooth-scroll anchoring, interactive accordion questions, and complete legal modal forms for terms and privacy protection.

---

## 📁 Project Directory Structure

```text
ReelSaver/
├── src/
│   ├── components/
│   │   ├── Header.tsx         # Fixed navigation & mobile drawers
│   │   ├── HeroDownloader.tsx # Main downloader mechanism
│   │   ├── Features.tsx       # Interactive feature grid
│   │   ├── HowItWorks.tsx     # Three-step guide
│   │   ├── FAQ.tsx            # Accordion-based FAQs
│   │   ├── Footer.tsx         # Brand disclaimer & legal anchors
│   │   └── PolicyModal.tsx    # Interactive modals for Contact, Privacy & Terms
│   ├── App.tsx                # Base coordinator state
│   ├── main.tsx               # Client entry point
│   ├── index.css              # Font pairings & styling variables
│   └── types.ts               # Core typescript schemas
├── server.ts                  # High-performance Express static server & scrapers
├── package.json               # Manifest dependencies & bundlers
├── tsconfig.json              # Compiler rules
└── vite.config.ts             # Bundler options
```

---

## 🚀 Run & Installation Guide

Follow these steps to run the application in your local environment:

### Prerequisite
Ensure you have **Node.js** (v18 or higher) and **npm** installed.

### 1. Install Dependencies
Run the package installation command to acquire necessary frontend/backend node packages:
```bash
npm install
```

### 2. Run in Development Mode
To boot up the live, interactive local development environment (Node Server with Hot Reloading):
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your web browser.

### 3. Build & Compile for Production
To bundle and optimize the application assets for high-performance hosting:
```bash
npm run build
```
This generates optimized production files under `dist/` and compiles the server into `dist/server.cjs`.

### 4. Start the Production Server
Run the compiled, performant backend server using:
```bash
npm start
```

---

## ☁️ Deployment Instructions

### Deployed Container / Cloud Run
The repository is fully configured with an Express server and bundled asset setup matching Cloud Run standards.
1. Build container: `docker build -t reelsaver .`
2. Push and deploy directly to Cloud Run or similar serverless container registries.

### Static Hosting Platforms (Netlify / Vercel / GitHub Pages)
If you only desire client-side functions, the static directory `dist/` can be deployed to Vercel, Netlify, or AWS S3 easily by running `npm run build`. Note that backend fallback scrapers operate through `server.ts`.
