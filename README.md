# 🐾 Fetch Vet Finder

An interactive vet finder app that helps pet owners discover nearby veterinary clinics with real-time search, smart filters, and an intuitive map interface. Built with Next.js, React, TypeScript, and Google Maps API.

**[Live Demo →](https://fetchvetfinder.netlify.app/)**

## Screenshot

<img width="1614" height="1362" alt="image" src="https://github.com/user-attachments/assets/474c7f59-5115-4587-bbb4-5d1c2d0b736f" />

## Features

- **Vet search** — Find nearby veterinary clinics using Google Places API
- **Interactive map** — Google Maps with custom markers and search radius overlay
- **Location search** — Google Places Autocomplete (Australia)
- **Smart filters** — Filter by distance, rating, open now
- **Map ↔ list sync** — Click a card to pan the map, click a marker to scroll the list
- **Detail panel** — Slide-in panel with photos, hours, reviews, phone, and directions
- **Mobile responsive** — Bottom sheet drawer on mobile, split layout on desktop
- **Design system** — Token-based design system matching Fetch brand
- **Tested** — Unit tests with Vitest + React Testing Library

## Tech Stack

| Layer      | Choice                                                      |
| ---------- | ----------------------------------------------------------- |
| Framework  | Next.js 16 + React 19 + TypeScript                          |
| Styling    | Tailwind CSS v4 + CSS custom properties (design tokens)     |
| Maps       | @vis.gl/react-google-maps + Google Places API               |
| State      | React hooks (useState, useCallback, useEffect)              |
| API        | Next.js API routes (server-side proxy for API key security) |
| Deployment | Netlify                                                      |
| Testing | Vitest + React Testing Library |

## Architecture Decisions

- **Server-side API proxy** — Google API key is hidden in Next.js API routes, never exposed to the client
- **Token-based design system** — CSS custom properties for colors, spacing, radius, and shadows for consistent, scalable styling
- **Component-driven** — Reusable UI primitives (Button, Badge, Skeleton, EmptyState) separated from feature components
- **Optimistic UX** — Skeleton loading states, smooth animations, and empty states for every data-fetching scenario
- **Accessibility** — ARIA labels on markers, keyboard-navigable cards, semantic HTML

## AI Usage

This project was built with AI assistance as a core part of the workflow:

- **Claude** — PRD drafting, component architecture planning, code review, debugging
- **Cursor** — Code autocompletion, refactoring, inline suggestions

AI accelerated the scaffolding and boilerplate, while design decisions, UX flows, and architectural choices were made by me. The goal was to demonstrate how AI tools can be used effectively without compromising code quality or understanding.

## Getting Started

```bash
# Clone
git clone https://github.com/minimalnomad/fetch-vet-finder.git
cd fetch-vet-finder

# Install
npm install

# Environment variables
cp .env.example .env.local
# Add your Google Maps API key

# Run
npm run dev
```

## Environment Variables

| Variable                          | Description                                  |
| --------------------------------- | -------------------------------------------- |
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` | Google Maps JavaScript API key (client-side) |
| `GOOGLE_MAPS_API_KEY`             | Google Maps Places API key (server-side)     |

## License

MIT
