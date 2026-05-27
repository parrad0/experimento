# Project Documentation

## Overview

This is a Hello World application built with Next.js 14 and TypeScript.

## Architecture

### Directory Structure

```
├── src/
│   ├── app/           # Next.js App Router pages
│   │   ├── layout.tsx # Root layout component
│   │   ├── page.tsx   # Home page component
│   │   └── globals.css # Global styles
│   └── components/    # Reusable React components
├── tests/             # Test files
├── docs/              # Documentation
└── public/            # Static assets
```

## Getting Started

See the main [README.md](../README.md) for installation and usage instructions.

## API Reference

### Components

#### `Home`
The main page component that displays "Hello World!" message.

**Location:** `src/app/page.tsx`

#### `RootLayout`
The root layout component that wraps all pages.

**Location:** `src/app/layout.tsx`

## Testing

Tests are located in the `tests/` directory and use Jest with React Testing Library.

Run tests with:
```bash
npm test
```
