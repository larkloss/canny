# Canny Landing Page - Design Guidelines

## Design Approach
**Reference-Based:** Gleap.io aesthetic with bold typography, floating UI elements, clean layouts, and vibrant gradients. Balance playful energy with professional credibility.

## Typography
- **Headings:** Bold sans-serif, extra-large sizes (text-5xl to text-7xl), creative word-splitting (e.g., "PredictAI-ble")
- **Body:** Clean sans-serif (text-base to text-lg), high readability
- **Emphasis:** Use font weight variations and size jumps for hierarchy

## Layout System
- **Spacing:** Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- **Containers:** max-w-7xl for main content, max-w-4xl for text-heavy sections
- **Sections:** Generous py-16 to py-24 vertical padding between major sections

## Color Strategy (Provided Later)
Design assumes vibrant purple/violet primary gradient with gold/amber accents against clean white background.

## Component Library

### Hero Section
- Full-width hero with large headline (split creative words)
- Subheadline explaining value proposition
- Primary CTA button (prominent, gradient background blur effect)
- **Floating Feature Pills:** 4-6 animated badges positioned around hero content (icons + short text)
- **Hero Image:** Abstract UI mockup showing chat interface with market cards and insight visualizations positioned right side or background

### Logo Bar
- Horizontal scrolling/grid of partner/platform logos (Polymarket, Kalshi, Metaculus, PredictIt)
- Subtle grayscale with hover color transition

### How It Works (3-Step Flow)
- Three cards in horizontal layout (grid-cols-1 md:grid-cols-3)
- Large numbered badges or icons
- Step title + description
- Visual flow indicators (arrows/lines between steps)

### Feature Showcase (Tabbed Interface)
- Tab navigation at top
- Content area shows feature details with icon, headline, description, and supporting visual
- Smooth tab transitions

### Comparison Table
- 5 columns: Feature name + 4 comparison options
- Checkmarks, X marks, warning icons for quick scanning
- Alternating row backgrounds for readability
- Sticky header on scroll

### Use Case Cards
- Grid layout (grid-cols-1 md:grid-cols-2 lg:grid-cols-4)
- Each card: emoji/icon, profession title, description
- Subtle hover lift effect

### Testimonials
- Card-based layout with rounded corners
- User avatar (circular), quote text, name, profession
- Optional profit indicator or metric badge
- Grid or carousel presentation

### Final CTA Section
- Centered, bold headline
- Email input + CTA button (inline form)
- Trust badges below (no credit card, free trial, etc.)

### Footer
- Multi-column layout with link groups
- Social icons
- Tagline/description

## Images
- **Hero Image (Required):** Large abstract UI mockup showing Canny's chat interface with colorful market cards, profit indicators, and insight visualizations. Position on right half or as background overlay. Should feel modern, dimensional, with subtle glow effects.
- **Feature Visuals:** Smaller UI screenshots or abstract illustrations for tabbed feature showcase
- **Avatar Images:** Circular user photos for testimonial cards

## Animations & Interactions
- **Minimal Animations:** Subtle floating effect on hero feature pills, smooth tab transitions
- **Hover States:** Gentle lift on cards (translate-y), scale on logos
- **No Complex Scroll Animations:** Keep page snappy and professional

## Navigation
- Sticky header with logo left, nav links center, CTA button right
- Clean, minimal design that doesn't compete with content
- Transparent background with blur when scrolling

## Accessibility
- High contrast text throughout
- Clear focus states on interactive elements
- Semantic HTML structure with proper headings

This design balances Gleap's playful, modern energy with the credibility needed for a financial prediction tool. Feature-rich sections showcase value comprehensively while maintaining visual cohesion through consistent spacing, typography hierarchy, and strategic use of gradients and floating elements.