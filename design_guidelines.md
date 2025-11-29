# Nusantara Travel - Design Guidelines

## Brand Identity
**Name:** Nusantara Travel  
**Tagline:** "Satu Platform untuk Semua Perjalananmu"  
**Target:** Indonesian domestic travelers  
**Language:** Bahasa Indonesia throughout

## Color System
**Primary Gradient:** Red spectrum (#b91c1c → #dc2626 → #fef2f2)  
**Secondary:** White (#ffffff) and light red (#fecaca)  
**Accent:** Use gradient variations for emphasis and depth  
**Philosophy:** Modern interpretation of Indonesian red-white identity

## Typography
**Font Families:** Poppins or Inter  
**Hierarchy:**
- Headlines: Bold, 32-48px
- Subheadings: Semi-bold, 20-28px
- Body: Regular, 14-16px
- Micro-copy: 12-14px

## Spacing System
Use Tailwind units: 2, 4, 8, 12, 16, 20, 24 for consistency  
**Section padding:** py-16 to py-24  
**Card spacing:** p-6 to p-8  
**Element gaps:** gap-4 to gap-8

## Component Library

### Navigation Header
- Logo (left aligned) with red gradient treatment
- Main menu: Beranda, Pesawat, Kereta, Hotel, Promo
- User account area (right aligned)
- Sticky on scroll with subtle shadow

### Hero Section
**Layout:** Full-width with background gradient  
**Search Box:** Tabbed interface (Pesawat/Hotel/Kereta) with contextual form fields  
**CTA:** Primary button with hover effects  
**Height:** 80vh on desktop, natural on mobile

### Cards
- Rounded corners (border-radius: 12-16px)
- Subtle shadow for depth
- Hover state with lift effect (transform + shadow)
- White background with red accent borders

### Buttons
- Primary: Red gradient with white text
- Secondary: White with red border
- Hover: Slight scale (1.02) + shadow increase
- Disabled: Reduced opacity

### Forms
- Real-time validation with inline feedback
- Clear labels and helper text
- Error states in red with icons
- Success states with checkmarks

## Page Structures

### Homepage
1. Hero with tabbed search (Pesawat/Hotel/Kereta)
2. "Mengapa Memilih Kami" features (3-4 column grid)
3. Promo banners (carousel or grid)
4. Trust elements (testimonials, stats, badges)

### Search Results
- Filters sidebar (desktop) / drawer (mobile)
- Results as information-rich cards
- Sorting dropdown
- Pagination or infinite scroll

### Booking Flow (Multi-step)
1. Data collection form
2. Order summary with price breakdown
3. Payment instructions
4. Confirmation screen

### Payment Page
- DANA transfer instructions prominently displayed
- Account number: 083831969909 a/n Admin Nusantara Travel
- Step-by-step guide with numbered list
- File upload component with validation (JPG/PNG, max 2MB)
- Clear visual feedback for upload status

### Confirmation
- Large success icon with red accent
- Booking code prominently displayed
- Timeline visualization for verification process
- Next steps clearly outlined

### Footer
- Company information and contact
- Social media icons
- Policy links (Privacy, Terms, Refund)
- Newsletter signup (optional)

## Interactions & Animations
- Subtle hover effects on interactive elements
- Loading states with spinners
- Smooth transitions (200-300ms)
- Micro-interactions for form validation
- Page transitions minimal and fast

## Images
**Hero Section:** Yes - use travel-themed imagery (Indonesian destinations, modern travelers, transportation)  
**Feature Cards:** Icons or small illustrative images  
**Promo Banners:** Destination photos with text overlays  
**Payment Instructions:** DANA logo and visual guides

## Responsive Behavior
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Tabbed search converts to accordion on mobile
- Sidebar filters become bottom sheet/drawer
- Single column layouts below md breakpoint

## Trust & Conversion Elements
- Security badges near payment section
- "24/7 Customer Support" messaging
- Transparent pricing (no hidden fees)
- Clear cancellation/refund policies
- Progress indicators throughout booking flow