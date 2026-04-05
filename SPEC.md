# Toko Emas Intan Krueng Geukueh - Demo Website Specification

## Project Overview
- **Project Name**: Toko Emas Intan Krueng Geukueh - Demo UI
- **Project Type**: NextJS Web Application (Demo)
- **Core Functionality**: Frontend demo untuk presentasi harga emas ke client tanpa backend
- **Target User**: Client presentasi, demo purposes only
---

## UI/UX Specification

### Layout Structure

**Pages:**
1. `/` - Public Gold Price Page
2. `/admin` - Admin Demo Page
3. `/whatsapp` - WhatsApp Generator Page

**Responsive Breakpoints:**
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### Visual Design

**Color Palette:**
- Primary Gold: `#D4AF37` (Classic Gold)
- Dark Gold: `#B8962E` (Deeper gold for hover)
- Light Gold: `#F5E6A3` (Soft gold accent)
- Background Dark: `#1A1A1A` (Near black)
- Background Card: `#242424` (Dark gray)
- Text Primary: `#FFFFFF` (White)
- Text Secondary: `#A0A0A0` (Gray)
- Success: `#4ADE80` (Green for buyback)
- Accent: `#F97316` (Orange for badges)

**Typography:**
- Font Family: `Outfit` (Google Fonts) - Modern geometric sans
- Headings: 700 weight
- Body: 400 weight
- Prices: 600 weight, larger size

**Spacing System:**
- Base unit: 4px
- Card padding: 24px
- Section gap: 32px
- Mobile margin: 16px

**Visual Effects:**
- Card shadows: `0 4px 20px rgba(212, 175, 55, 0.1)`
- Gold gradient border on active elements
- Subtle glow on gold elements
- Glassmorphism on cards: `backdrop-blur-sm`

### Components

**1. Header/Navigation**
- Logo text: "Toko Emas Intan"
- Subtitle: "Krueng Geukueh"
- Navigation links: Harga | Admin | WhatsApp
- Active indicator with gold underline

**2. Price Card**
- Karat label (24K, 23K, 22K, Buyback)
- Price in large text
- Currency format: "Rp {price}"
- Gold icon/gem icon
- Hover: subtle lift animation

**3. Button Variants**
- Primary: Gold background, dark text
- Secondary: Transparent with gold border
- WhatsApp: Green (#25D366) with icon
- Refresh: Circular with rotation animation

**4. Admin Input Form**
- Labeled input fields
- Gold focus ring
- Update button with loading state

**5. WhatsApp Preview Card**
- Chat bubble style
- Copy button
- Share to WA button
- Preview toggle

**6. Badge**
- "Update Otomatis" with pulsing dot
- "Realtime" label

**7. Price Chart (Dummy)**
- Simple line chart showing price trends
- Mock data visualization

---

## Functionality Specification

### 1. Public Price Page

**Features:**
- Display current gold prices (stored in local state)
- Default prices:
  - 24K: Rp 1.500.000/gram
  - 23K: Rp 1.437.500/gram
  - 22K: Rp 1.375.000/gram
  - Buyback: Rp 1.400.000/gram
- Show last update timestamp
- WhatsApp button: Opens wa.me link
- Refresh button: Triggers update animation, updates timestamp
- Auto-refresh badge with pulsing indicator
- Dummy price chart showing 7-day trend

**Interactions:**
- Click refresh: Rotate animation, update "last updated" time
- Hover on cards: Subtle scale/glow effect

### 2. Admin Demo Page

**Features:**
- Fake login form (username: admin, password: admin)
- After login: Show price input form
- Input fields for each karat type
- Update button saves to local state on public page
- Shows success message on update

**Interactions:**
- Login validation with error message
- Form submission updates global state
- Redirects to price page after update (optional)

### 3. WhatsApp Generator Page

**Features:**
- Display generated message preview
- Message format:
```
Harga Emas Hari Ini
Toko Emas Intan Krueng Geukueh

Update: {tanggal}

24K : Rp {harga}
23K : Rp {harga}
22K : Rp {harga}

Buyback : Rp {harga}

Alamat:
Jl. Ramai - Krueng Geukueh

Hubungi:
0823-7121-4400
```

**Interactions:**
- Copy button: Copies message to clipboard, shows toast
- Share WA button: Opens wa.me with pre-filled message
- Preview toggle: Show/hide formatted preview

---

## Acceptance Criteria

### Visual Checkpoints
- [ ] Dark theme with gold accents throughout
- [ ] All cards have proper shadows and glow effects
- [ ] Responsive layout works on mobile (< 640px)
- [ ] Animations are smooth (60fps)
- [ ] Fonts load correctly (Outfit)

### Functional Checkpoints
- [ ] Price page displays all 4 prices
- [ ] Admin login works with admin/admin
- [ ] Admin can update prices (persists in session)
- [ ] WhatsApp generator produces correct format
- [ ] Copy button copies to clipboard
- [ ] Refresh button updates timestamp
- [ ] Auto-refresh badge pulses

### Demo-Only Notes
- No actual backend/API calls
- Data persists only in browser session
- Prices are illustrative, not real market data