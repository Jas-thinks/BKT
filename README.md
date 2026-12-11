# Bunty Ki Tapree

A website for a local chai stall: menu, daily deals, job openings, Instagram updates and customer reviews, with a small admin area.

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4, with Supabase as the backend.

**Live:** https://bkt-public.vercel.app

> The public deployment renders correctly, but the Supabase tables currently contain no rows, so menu and deal sections are empty.

## Features
- **Single-page storefront** with tabs for Deals, Menu, Jobs, Instagram and Reviews (`components/TapriClient.tsx`).
- **Reviews** written to a Supabase `reviews` table from the browser.
- **Admin** (`/admin`) and **login** (`/login`) routes for managing content.
- Server-fetched initial data, then client-side interaction.

## Run locally
```bash
npm install
cp .env.example .env.local   # then set the two values below
npm run dev                  # http://localhost:3000
```
Environment variables:
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```
The Supabase project (tables and policies) is not included in this repository.

## Deployment
The app is deployed on Vercel. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in the Vercel project; do not commit `.env.local`.
