# Nusantara Travel

## Overview
**Nusantara Travel** is a comprehensive travel booking platform for Indonesian domestic travelers. The platform allows users to search and book flights, trains, and hotels with an integrated payment system using DANA.

**Tagline:** "Satu Platform untuk Semua Perjalananmu"

## Tech Stack
- **Frontend:** React, TypeScript, Tailwind CSS, Shadcn UI, Wouter (routing), TanStack Query
- **Backend:** Express.js, TypeScript
- **Storage:** In-memory storage with sample data
- **File Uploads:** Multer for payment proof uploads

## Project Structure
```
client/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── ui/           # Shadcn UI components
│   │   ├── Header.tsx    # Navigation header
│   │   ├── Footer.tsx    # Site footer
│   │   ├── HeroSection.tsx
│   │   ├── FeaturesSection.tsx
│   │   └── PromoSection.tsx
│   ├── pages/            # Page components
│   │   ├── Home.tsx
│   │   ├── FlightLanding.tsx
│   │   ├── FlightSearch.tsx
│   │   ├── TrainLanding.tsx
│   │   ├── TrainSearch.tsx
│   │   ├── HotelLanding.tsx
│   │   ├── HotelSearch.tsx
│   │   ├── Booking.tsx
│   │   ├── Payment.tsx
│   │   ├── Confirmation.tsx
│   │   └── Promo.tsx
│   ├── hooks/
│   ├── lib/
│   └── App.tsx
server/
├── routes.ts             # API routes
├── storage.ts            # Data storage layer
└── index.ts
shared/
└── schema.ts             # Shared types and schemas
```

## Key Features
1. **Homepage** - Hero section with tabbed search (Pesawat/Kereta/Hotel)
2. **Search Results** - Filterable and sortable results with price, time, and category filters
3. **Booking Flow** - Multi-step booking with passenger/guest data collection
4. **Payment** - DANA transfer instructions with payment proof upload
5. **Confirmation** - Booking status with verification timeline

## API Endpoints
- `GET /api/flights` - List flights (query: origin, destination, class)
- `GET /api/flights/:id` - Get single flight
- `GET /api/trains` - List trains (query: origin, destination, class)
- `GET /api/trains/:id` - Get single train
- `GET /api/hotels` - List hotels (query: city)
- `GET /api/hotels/:id` - Get single hotel
- `GET /api/bookings` - List bookings
- `GET /api/bookings/:id` - Get single booking
- `POST /api/bookings` - Create booking
- `POST /api/upload-payment` - Upload payment proof

## Payment Information
- **Method:** DANA Transfer
- **Number:** 083831969909
- **Name:** Admin Nusantara Travel
- **Max File Size:** 2MB (JPG/PNG only)

## Design System
- **Primary Color:** Red gradient (#b91c1c → #dc2626)
- **Font:** Poppins / Inter
- **Language:** Bahasa Indonesia

## Running the Project
```bash
npm run dev
```
The application runs on port 5000.

## Recent Changes
- Initial implementation with full booking flow
- Flight, train, and hotel search with filters
- DANA payment integration
- Responsive design for all screen sizes
