# Mvslframe Portfolio

A modern interactive portfolio website for **Mvslframe**, built with **React** and **Vite**.

## Features

- Scroll-scrubbed pinned stages with 3D card choreography
- Animated top navigation bar with frosted-glass shrink, sliding active pill, scrollspy, and mobile popover menu
- Expandable Archive accordion strip gallery
- Interactive doodle ball physics pit
- Dual-mode architectural bottom navigation bar (Synnax-inspired) with `EdgeRulers`, split-half hover typography, and pointer-tracking `MVSLFRAME` SVG wordmark
- Full light/dark theme toggle with icon morph

## Project Structure

```text
mvslframe-portfolio/
├── public/assets/           # 55 WebP visual assets
├── src/
│   ├── components/          # Modular React UI sections
│   ├── data/                # Structured portfolio data
│   ├── hooks/               # Animation, physics & navigation engine
│   ├── styles/              # Modular CSS architecture
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Getting Started

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```
