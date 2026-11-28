# HalliSetu — Project Rules

## Overview
HalliSetu is a digital property tax management platform for Gram Panchayat services.
Tagline: Bridging Citizens, Properties and Panchayat Services.
Demo: One fictional Gram Panchayat (Demo Halli), Taluk: Bantwal, District: Dakshina Kannada, 250 fictional properties. All payments simulated. No real government database integration.

## Technology
- React, Vite, TypeScript, Tailwind CSS (frontend)
- Node.js, Express.js (backend)
- Supabase PostgreSQL and Auth
- npm workspaces (monorepo)

## Design Rules (non-negotiable)
- Light mode ONLY. Never implement dark mode.
- Primary color: #0F6E56
- Background: #FAF9F5
- Cards: #FFFFFF
- Main text: #2C2C2A
- Accent: #EF9F27
- Focus ring: #A65E00
- English font: Inter
- Kannada font: Noto Sans Kannada
- Responsive and accessible interfaces.

## Working Rules
- Do not copy the previous generated frontend.
- Do not install unnecessary dependencies.
- Do not create the entire application in one go.
- Do not implement mock backend functionality pretending to be real.
- Never overwrite existing files without inspecting them.
- Explain the files you create and why.
- Work in small, verifiable stages.
- No dark mode — ever.

## Folder Structure
- apps/web — React + Vite + TypeScript frontend
- apps/api — Node.js + Express backend
- supabase/ — migrations, seed.sql, Supabase configuration
- docs/ — architecture documentation
- Root: package.json, .gitignore, .env.example, AGENTS.md, README.md

## apps/web/src
components, features (citizen, employee, admin, auth), layouts, pages, hooks, lib, locales

## apps/api/src
config, controllers, middleware, routes, services, utils

## Before proceeding
- Wait for user approval before implementing application code.
- Run lint and typecheck commands after code changes when available.
- Do not commit unless explicitly asked.
