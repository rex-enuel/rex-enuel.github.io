# Emmanuel Okechukwu Portfolio

A modern, performant portfolio website built with Next.js 14, Tailwind CSS, and GSAP.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS 3.4
- **Animation**: GSAP 3.12 with @gsap/react
- **Language**: TypeScript 5.4
- **Linting**: ESLint 8.57 with Next.js config
- **Deployment**: Static export

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm 9 or later

### Installation

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Building

Build for production (static export):

```bash
npm run build
```

The static files will be generated in the `out/` directory.

### Preview Production Build

```bash
npm run start
```

### Linting

```bash
npm run lint
```

## Project Structure

```
├── app/                    # Next.js App Router pages
├── components/             # React components
├── lib/                    # Utility functions
├── public/                 # Static assets
├── styles/                 # Global styles
├── .eslintrc.json          # ESLint configuration
├── next.config.js          # Next.js configuration
├── package.json            # Project dependencies
├── postcss.config.js       # PostCSS configuration
├── tailwind.config.ts      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── README.md               # This file
```

## Design System

The design system is defined in `tailwind.config.ts`:

- **Colors**:
  - `base`: #0a0a0a (near black)
  - `accent`: #00ffff (cyan)
  - `muted`: #6b6b6b (gray)

- **Typography**:
  - Heading: Space Grotesk
  - Body: Inter
  - Mono: JetBrains Mono

- **Spacing Unit**: 8px

## Features

- Static site generation for optimal performance
- Dark mode support (class-based)
- Smooth animations with GSAP
- Responsive design with Tailwind CSS
- Type-safe development with TypeScript

## License

MIT