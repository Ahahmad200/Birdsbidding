# Design Brief

## Direction

FarmWise — Agricultural-heritage dashboard system for farmers and agribusiness managers. Trust and grounding through organic green palette with warm cream backgrounds.

## Tone

Organic, trustworthy, grounded. Deep forest green primary conveys agricultural heritage and stability; cream backgrounds and soft shadows create warmth and accessibility. Inverse: green-tinted dark mode maintains visual coherence in evening/night use.

## Differentiation

Sidebar navigation with agricultural sections (Dashboard, Crops, Livestock, Inventory, Tasks, Finances); warm card-based layout; earthy chart palette (greens, browns, sage, ochre) integrates data visualization as part of the farming experience; green accents on active states reinforce field-to-table metaphor.

## Color Palette

| Token      | Light OKLCH   | Dark OKLCH    | Role                             |
| ---------- | ------------- | ------------- | -------------------------------- |
| background | 0.96 0.015 75 | 0.15 0.02 155 | Cream (light), forest (dark)     |
| foreground | 0.2 0.03 140  | 0.92 0.01 150 | Deep green text                  |
| card       | 0.98 0.01 75  | 0.18 0.022 155| Warm white / dark green          |
| primary    | 0.42 0.12 140 | 0.65 0.18 155 | Deep forest green (CTA, active)  |
| accent     | 0.55 0.1 160  | 0.7 0.12 85   | Muted sage (light), warm gold    |
| muted      | 0.92 0.02 75  | 0.21 0.025 155| Soft cream / dark secondary      |

## Typography

- Display: Lora — editorial, heritage-driven headings and section titles. Serif warmth conveys agricultural heritage.
- Body: Satoshi — friendly, clean UI text and paragraphs. Sans-serif accessibility for small text.
- Mono: JetBrains Mono — technical data and code snippets (weather reports, formulas, inventory codes).
- Scale: Hero `text-5xl md:text-7xl font-bold tracking-tight`, h2 `text-3xl md:text-5xl font-bold tracking-tight`, label `text-sm font-semibold tracking-widest uppercase`, body `text-base`

## Elevation & Depth

Soft shadow hierarchy (no harsh shadows) with warm undertones. Cards elevated 1–2px with subtle warm shadows (`shadow-sm` with warm tint). Active sidebar items receive primary green background; inactive items use muted background. Depth through background color alternation, never gloss or glow.

## Structural Zones

| Zone    | Background           | Border             | Notes                                                              |
| ------- | -------------------- | ------------------ | ------------------------------------------------------------------ |
| Header  | bg-card border-b     | border-border      | Cream/dark green card with top border; logo + dark mode toggle     |
| Sidebar | bg-sidebar           | border-sidebar-border| Persistent left sidebar (mobile: collapsible hamburger); nav items with hover/active states |
| Content | bg-background        | —                  | Main content area with alternating muted/card backgrounds per section |
| Footer  | bg-muted/50 border-t | border-border      | Subtle footer with copyright and links                             |

## Spacing & Rhythm

Spacious, breathing layout: 2rem section gaps, 1rem card internal padding, 0.5rem component micro-spacing. Sidebar nav items: 0.75rem padding. Chart containers: 1.5rem padding. Mobile-first: reduce gaps by 25% at 320px, normal at 768px+.

## Component Patterns

- Buttons: Primary (bg-primary text-primary-foreground, hover:bg-primary/90), Secondary (bg-secondary text-secondary-foreground), Accent (bg-accent text-accent-foreground)
- Cards: 4–6px border-radius, bg-card, subtle warm shadow, padding 1rem
- Badges: Farm-specific statuses (Active, Completed, Pending) using muted + primary colors
- Sideba Items: Rounded 4px, hover:bg-accent, active:bg-primary text-primary-foreground

## Motion

- Entrance: Fade-in 300ms on page load; staggered card reveal (100ms offset)
- Hover: All interactive elements: bg/border transition-smooth 200ms, no bounce
- Decorative: Subtle pulse on KPI badges (2s ease-in-out infinite); gentle sidebar toggle slide (250ms ease-out)

## Constraints

- No gradients on text (use solid Lora headings)
- No gloss, glow, or neon-style shadows
- All chart colors from --chart-1 through --chart-5 (farm-appropriate earthy palette)
- Sidebar fixed width 280px; mobile hamburger toggles sidebar over content
- Dark mode persisted in localStorage (no flashing on reload)

## Signature Detail

Agricultural metaphor in accent usage: green highlights active/growth states (crops in growth stages, active tasks); warm gold accents (dark mode) evoke harvest and yield. Every interactive element signals action through color intent, never decoration.
