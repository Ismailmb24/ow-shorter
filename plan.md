# ow-shorter — Project Plan

## Overview
**ow-shorter** is a client-side web app that shortens URLs and generates QR codes. Data persists in `localStorage` (no backend).

## Tech Stack
- **Framework:** React (Vite)
- **Styling:** Tailwind CSS
- **Persistence:** browser `localStorage`
- **Routing:** React Router (query params for toggler state)
- **QR Generation:** `QRdx` QR code image API
- **URL Shorter:** `lix.li` SDK for generating short links

## Pages & Routes

| Route | Page | Purpose |
|-------|------|---------|
| `/` | Home | Entry page; create short links and/or QR codes |
| `/links` | Links | History of shortened links |
| `/qr-codes` | QR Codes | History of generated QR codes |

## Home Page (`/`)
- **Toggler** at top: "Short Link" \| "Generate QR Code"
- **Toggler state:** driven by query parameter `?type=short` or `?type=qr`; defaults to **Short Link** when no query param exists
- **Short Link form:** title (optional), destination URL, optional tags → generates short link
- **QR Code form:** title (optional), destination URL/content, optional tags → generates QR code
- On save: entry written to `localStorage`, user redirected to respective history page

## Links Page (`/links`)
- List of historical shortened links, each row showing:
  - Title
  - Destination URL
  - Short link (clickable/copyable)
  - Date of generation
  - Tags (if any)
- **"Create new" button** at top → navigates to `/` with `?type=short`

## QR Codes Page (`/qr-codes`)
- List of historical QR codes, each row showing:
  - Title
  - Destination URL/content
  - Generated QR code (image)
  - Date of generation
  - Tags (if any)
- **"Create new" button** at top → navigates to `/` with `?type=qr`

## Data Model (localStorage)
```ts
type LinkEntry = {
  id: string;
  title?: string;
  destinationUrl: string;
  shortCode: string;
  shortUrl: string;
  tags: string[];
  createdAt: string; // ISO string
};

type QrEntry = {
  id: string;
  title?: string;
  content: string;
  qrImageUrl: string; // data URL
  tags: string[];
  createdAt: string; // ISO string
};
```
Storage keys: `ow_links`, `ow_qr_codes`.

## Navigation Behavior
- "Create new" on `/links` → `/` with `?type=short`
- "Create new" on `/qr-codes` → `/` with `?type=qr`
- Home toggler reads `?type` on mount; default = `short`

## Definition of Done (Project Completion)
- [x] React + Tailwind project scaffolds and runs (`npm run dev`)
- [ ] Three routes work: `/`, `/links`, `/qr-codes`
- [ ] Home toggler switches modes via query param; defaults to Short Link
- [ ] Short link creation persists to `localStorage` and appears on `/links`
- [ ] QR code creation persists to `localStorage` and appears on `/qr-codes`
- [ ] History lists display title, destination, short link/QR image, date, tags
- [ ] "Create new" buttons redirect to home with correct query param
- [ ] Short links are copyable; QR images are viewable/downloadable
- [ ] Responsive layout (mobile + desktop)
- [ ] `npm run build` succeeds without errors

## Future Considerations (Post-MVP)
- Edit/delete entries
- Custom short codes
- QR code customization (colors, size)
- Export/import data
- Analytics (click counts)