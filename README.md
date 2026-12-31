# Night Desk
> **Your Business Never Sleeps, Neither Does Your Support**

A modern role-based web application for managing a night-time e-commerce customer support agency.

## Included Portals
1. **Public Plans & Pricing Page**: Showcases subscription packages, night windows, channels, features, and a built-in **Request This Plan** form.
2. **Super Admin (`super_admin`)**: Full monitoring dashboard, approve/reject client requests, manage subscription plans, add agents, assign nightly shifts, and approve/publish daily reports.
3. **Agent (`agent`)**: View assigned shifts, read store SOP guidelines, check in/out of shifts, and submit daily shift reports.
4. **Client (`client`)**: View active plan & support window, read verified daily reports, and update store SOP guidelines.

## Run Locally
```bash
npm install
npm run dev
```

## Build for Production
```bash
npm run build
```

## Optional Supabase Setup
A complete PostgreSQL + RLS migration is included at `supabase/migrations/001_init.sql`.
Copy `.env.example` to `.env` and add your Supabase credentials to connect cloud authentication and database.
