# HalliSetu

Digital property tax management platform complementing Gram Panchayat services.

**Tagline:** Bridging Citizens, Properties and Panchayat Services.

## Demo Environment
- One fictional Gram Panchayat: Demo Halli
- Taluk: Bantwal
- District: Dakshina Kannada
- 250 fictional properties
- All payments simulated
- No real government database integration

## Modules
- **Citizen:** Property search, tax details, simulated payments, digital receipts, payment history, Kannada/English, help and assisted-payment requests
- **Employee:** Assigned property list, QR scanning, field visit logging, assisted-payment workflow, offline visit logging and sync, property verification requests
- **Admin:** Dashboard, property management, employee management, property assignments, assessments, verification and complaint inbox, payments, analytics and property map, reports, audit logs

## Tech Stack
- React, Vite, TypeScript, Tailwind CSS
- Node.js, Express.js
- Supabase PostgreSQL and Auth
- npm workspaces monorepo

## Project Structure
```
apps/web      # React + Vite + TypeScript frontend
apps/api      # Node.js + Express backend
supabase/     # Migrations, seed.sql, Supabase configuration
docs/         # Architecture documentation
```

## Design Rules
- Light mode only. No dark mode.
- Primary: #0F6E56 | Background: #FAF9F5 | Cards: #FFFFFF | Text: #2C2C2A
- Accent: #EF9F27 | Focus ring: #A65E00
- Fonts: Inter (English), Noto Sans Kannada (Kannada)
