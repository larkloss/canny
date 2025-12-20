# Canny Design Guidelines - Zen/Minimal Style

## Design Philosophy
A calm, airy, and refined aesthetic inspired by Gleap.io and Manus.im. Emphasizes whitespace, elegant typography, and soft pastel accents. The design feels sophisticated yet approachable.

## Color Palette

### Light Mode
- **Background**: Warm cream/off-white (#F4F2F0 / 32 12% 95%)
- **Foreground**: Pure black (#000000)
- **Card**: Slightly lighter cream (#FAF9F7)
- **Border**: Subtle warm gray (rgba(0,0,0,0.08))
- **Primary**: Soft cyan (#91E0FF) - used sparingly for highlights
- **Accent**: Soft lavender/pink (#F1CCFF) - used for decorative touches
- **Muted**: Warm gray for secondary text

### Dark Mode
- **Background**: Deep charcoal (#0F0F0F)
- **Foreground**: Off-white (#F5F5F5)
- **Card**: Slightly lighter charcoal (#1A1A1A)
- **Primary**: Soft cyan (#91E0FF)
- **Accent**: Soft lavender (#F1CCFF)

## Typography

### Font Families
- **Headings**: Serif font (Playfair Display, Georgia, serif) - elegant, refined
- **Body**: Clean sans-serif (Inter, system-ui, sans-serif) - readable, modern

### Font Sizes
- **Hero H1**: 48-62px (responsive with clamp)
- **Section H2**: 36-48px
- **Body**: 16-18px
- **Small/Caption**: 14px

### Text Treatment
- Headings use tight letter-spacing (-0.02em)
- Body text uses relaxed line-height (1.6-1.8)
- Minimal use of bold - rely on size and color for hierarchy

## Spacing & Layout

### Principles
- Generous whitespace - let content breathe
- Maximum content width: 1152px (max-w-6xl)
- Section padding: py-20 to py-24
- Consistent gap patterns: 4, 8, 12, 16, 24, 32, 48, 64px

### Cards & Containers
- Border radius: 8px (rounded-lg) for most elements
- Pill shapes for buttons and badges (rounded-full)
- Subtle shadows: 0 8px 24px rgba(0,0,0,0.06)
- Very thin borders: 1px solid with low opacity

## Components

### Buttons
- Primary: Soft dark background with white text, pill-shaped
- Ghost: Transparent with subtle border, pill-shaped
- Keep padding generous but not excessive

### Cards
- Flat design with subtle border
- No heavy shadows
- Clean, minimal internal padding (p-6 to p-8)

### Badges/Pills
- Thin outline style
- Subtle background (bg-muted or transparent)
- Small, understated

### Feature Tabs
- Icon + label horizontal layout
- Simple underline or subtle background for active state
- Clean, evenly spaced

## Visual Effects

### What to Avoid
- Heavy gradients
- Neon colors
- Blur orbs/glows
- Excessive animations
- Drop shadows

### What to Use
- Subtle hover transitions (opacity, slight translate)
- Clean dividers
- Soft, natural shadows where needed
- Static, refined decorative elements

## Imagery
- Product screenshots with natural, soft shadows
- Clean mockups on cream backgrounds
- Minimal iconography using line-style icons

## Interaction States
- Hover: Subtle opacity change or slight elevation
- Active: Gentle press effect
- Focus: Clean ring outline matching primary color
