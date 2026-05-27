# Next.js Hello World App

A Hello World application built with Next.js and TypeScript.

## Project Structure

```
├── src/
│   ├── app/           # Next.js App Router pages and layouts
│   │   ├── layout.tsx # Root layout component
│   │   ├── page.tsx   # Home page (Hello World)
│   │   └── globals.css # Global styles
│   ├── components/    # Reusable React components
│   └── lib/           # Utility functions and libraries
├── tests/             # Test files
├── docs/              # Project documentation
├── package.json       # Dependencies and scripts
├── tsconfig.json      # TypeScript configuration
├── next.config.js     # Next.js configuration
└── .gitignore         # Git ignore rules
```

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. Install dependencies:

```bash
npm install
```

2. Run the development server:

```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run test` - Run tests

## Technologies

- [Next.js 14](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [React 18](https://react.dev/) - UI library

## License

This project is private.
