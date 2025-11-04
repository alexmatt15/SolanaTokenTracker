# Design Guidelines: x402,402,402x Solana Token Explorer

## Design Approach

**Modern Crypto Explorer**: Drawing inspiration from contemporary Web3 applications with bold gradients, centered hero layouts, and search-first functionality. The design emphasizes visual impact, smooth gradients, and an immersive dark theme experience.

**Key Design Principles**:
- Hero-first layout: Large, centered typography with gradient accents
- Search-driven experience: Prominent search functionality
- Visual hierarchy through gradients: Purple/blue to green gradients for emphasis
- Dark theme optimized: Deep backgrounds with vibrant accent colors
- Modern Web3 aesthetics: Badges, smooth transitions, glass-morphism effects

---

## Core Design Elements

### A. Typography

**Font Stack**: 
- Primary: 'Inter' (via Google Fonts) - exceptional readability for data-heavy interfaces
- Monospace: 'JetBrains Mono' - for contract addresses, transaction hashes, numerical data

**Type Scale**:
- Hero/Token Name: text-4xl md:text-5xl font-bold
- Section Headers: text-2xl font-semibold
- Metric Labels: text-sm font-medium uppercase tracking-wide
- Metric Values: text-3xl md:text-4xl font-bold (for key stats like price, mcap)
- Data Points: text-base font-medium
- Secondary Info: text-sm
- Contract Addresses: text-xs md:text-sm font-mono

---

### B. Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, and 12
- Tight spacing (p-2, gap-2): Within data groups, icon-text pairs
- Standard spacing (p-4, gap-4): Card padding, form elements
- Medium spacing (p-6, gap-6): Between related sections
- Large spacing (p-8, gap-8): Major section separation
- XL spacing (p-12): Page margins on desktop

**Grid Structure**:
- Main container: max-w-7xl mx-auto px-4 md:px-6
- Dashboard grid: grid-cols-1 lg:grid-cols-3 gap-6
- Metric cards: grid-cols-2 md:grid-cols-4 gap-4
- Full-width sections for charts and tables

---

### C. Component Library

#### 1. Token Header Card
- Prominent token name display with symbol
- Contract address with one-click copy button
- Quick stats bar (price, 24h change, mcap, volume)
- Verification badge if applicable
- Social links row (Twitter, Telegram, Website) with icon buttons
- Layout: Centered content block, max-w-4xl

#### 2. Metrics Dashboard Grid
Three-column layout on desktop (single column mobile):
- **Column 1: Market Metrics Card**
  - Market Cap (large display)
  - Fully Diluted Valuation
  - 24h Volume
  - Liquidity
  
- **Column 2: Token Info Card**
  - Creation Date/Time (formatted prominently)
  - Creator Address (truncated, copyable)
  - Total Supply
  - Holders Count
  
- **Column 3: Trading Info Card**
  - Price in USD (largest metric)
  - Price in SOL
  - 24h High/Low
  - Price Change % (with color indicator)

Each metric card has:
- Border treatment (border rounded-lg)
- Padding: p-6
- Label above value pattern
- Hover state for interactivity

#### 3. Contract Address Display
- Full address shown with monospace font
- Copy button integrated inline
- Truncated version on mobile (0x1234...5678)
- Success toast on copy
- Visual feedback: button transforms to checkmark briefly

#### 4. Social Links Section
Horizontal icon row with:
- Website link (globe icon)
- Twitter/X (brand icon)
- Telegram (brand icon)
- Discord (brand icon, if available)
Each as rounded-full icon button (w-10 h-10)
Spacing: gap-4

#### 5. Chart Placeholder Area
- Reserved space for price chart integration
- Aspect ratio: aspect-video on desktop
- Height constraint: h-96 on desktop, h-64 on mobile
- Border and rounded corners matching card style

#### 6. Refresh Controls
- Floating refresh button (top-right of main content)
- Auto-refresh toggle
- Last updated timestamp (text-xs)
- Loading spinner during data fetch

#### 7. Data Tables (if needed)
- Recent transactions or holder distribution
- Alternating row pattern for readability
- Sticky header on scroll
- Monospace for addresses and amounts

---

### D. Interaction Patterns

**Copy-to-Clipboard**: 
- Appears on contract addresses, transaction hashes
- Icon transitions: copy → checkmark → copy (2-second cycle)
- Micro-animation on click

**Data Loading States**:
- Skeleton loaders matching card layouts
- Shimmer effect for placeholder content
- Smooth fade-in when data populates

**Percentage Indicators**:
- Positive changes: Green-tinted background
- Negative changes: Red-tinted background  
- Include directional arrows (↑↓)

**External Links**:
- Social icons open in new tab
- Scan links (Solscan/Solana Explorer) clearly marked
- Underline on hover for text links

---

## Images

**No hero image needed** - This is a data dashboard application where information density takes priority over visual storytelling. The token symbol/logo can be displayed as a small icon (w-12 h-12 or w-16 h-16) next to the token name in the header card.

**Optional token logo**: If available via API, display circular token logo (rounded-full) at the top of the Token Header Card, size: w-20 h-20 md:w-24 md:h-24

---

## Page Structure

**Single-Page Dashboard Layout**:
1. **App Header** (sticky top)
   - Logo/branding left
   - Search functionality (to find other tokens, future feature)
   - Network indicator (Solana badge)

2. **Token Header Card** (prominent, centered)
   - Token name and symbol
   - Contract address
   - Quick action buttons (copy, scan)

3. **Metrics Grid** (3-column desktop, stacked mobile)
   - Market, Token, Trading info cards

4. **Social Links Bar** (centered)

5. **Chart Section** (full-width within container)

6. **Additional Data** (if APIs provide)
   - Top holders table
   - Recent transactions
   - Pool information

**Responsive Behavior**:
- Desktop (lg+): 3-column grid, side-by-side metrics
- Tablet (md): 2-column where appropriate
- Mobile: Single column stack, compact card padding (p-4 instead of p-6)

---

## Accessibility & Best Practices

- All interactive elements have visible focus states
- Color is not the sole indicator for positive/negative changes (use icons too)
- Copy buttons have aria-labels
- Loading states announced to screen readers
- Sufficient contrast for all text (especially against card backgrounds)
- Touch targets minimum 44x44px on mobile