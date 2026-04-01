# ApnaPOS — India's Smartest Restaurant Platform

A full-featured restaurant POS/billing SaaS demo application. Built as an interactive prototype for a Petpooja-style restaurant management platform.

## Features

- **Billing / POS** — Dine-in, Delivery, Pickup with menu management, cart, KOT, and payment processing
- **Table Management** — Real-time table status across multiple floor areas
- **Live Orders** — Order tracking with status filters (Preparing, Ready, Served, Done)
- **Dashboard** — Revenue analytics, hourly trends, payment split, top items, Zomato/Swiggy stats
- **Inventory** — Stock levels, critical alerts, restock management
- **Staff Management** — Roles, shifts, table assignments, order tracking
- **Integrations** — Zomato, Swiggy, Tally, WhatsApp, Razorpay, and more
- **Settings** — Outlet config, tax, hardware, online ordering setup

## Tech Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3**
- **Recharts** (analytics charts)
- **Lucide React** (icons)

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deploy to Vercel

### Option 1: Vercel CLI
```bash
npm i -g vercel
vercel
```

### Option 2: GitHub + Vercel Dashboard
1. Push this repo to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the GitHub repo
4. Vercel auto-detects Vite — just click Deploy

## Project Structure

```
apna-pos/
├── public/
│   └── favicon.svg
├── src/
│   ├── App.jsx          # Main application (all modules)
│   ├── main.jsx         # React entry point
│   └── index.css        # Tailwind + global styles
├── index.html           # HTML entry
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json
└── .gitignore
```

## License

Private — Demo prototype for Apna Dhaba.
