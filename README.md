# BFF4Ever

A custom Next.js experience celebrating lifelong friendship. The site blends bold typography, interactive photo galleries, playlists, and personal stories into a single scrolling homepage.

## Overview

- Built with **Next.js 16** and **React 19**
- Styled using Tailwind CSS and custom animations
- All assets (photos, icons, playlists) are hosted locally in the `public/` directory

## Features

1. **Interactive gallery** – hover and modal effects emphasize shared memories.
2. **Themed navigation** – quick access to Journey, Music, and Letter sections.
3. **Lightweight glitter overlay** – subtle ambient animation applied globally.

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm (recommended) or npm/yarn

### Installation
```bash
pnpm install
```

### Development server
```bash
pnpm dev
```
The app runs on [http://localhost:3000](http://localhost:3000) by default.

### Production build
```bash
pnpm build
pnpm start
```

## Project Structure
```text
app/            # Next.js App Router pages/layouts
components/     # Reusable UI components
public/         # Images and static assets
styles/         # Global styles
```

## Customization Tips
- Replace images in `public/` with your own friendship photos.
- Update copy in the relevant pages under `app/`.
- Adjust colors/animations via Tailwind config or component classes.

## License
This project is provided as-is for personal use. Adapt and share with your favorite people.
