# maciejturek.com — Front-End Facelift (Demo)

> A premium CSS redesign of maciejturek.com — same content, modern visual treatment.

## Pages Included

| Page | File | Description |
|------|------|-------------|
| Homepage | `index.html` | Hero, trusted-by, value prop, deliverables, pricing cards, FAQ accordion, testimonial, CTA |
| Service (long-form template) | `services.html` | Conversion Funnel Fix — step process, callouts, proof, FAQ |
| Client Results | `results.html` | Result cards with metric badges, CTA block |
| Contact | `contact.html` | Dual CTA (call vs email), styled form, direct contact bar |

## What Changed

### Visual Hierarchy & Typography
- **Type scale** using a Major Third ratio (1.25) with Inter font for premium readability
- Heading letter-spacing tightened (`-0.02em`) for a modern, confident feel
- Increased line-height (`1.7`) for body text to improve scannability

### Spacing System
- Consistent spacing scale from `0.25rem` (4px) to `8rem` (128px)
- Section padding standardized at `6rem` top/bottom (desktop), scaling down on mobile
- Card padding, list spacing, and form spacing all drawn from the same scale

### Navigation & Header
- **Sticky header** with `backdrop-filter: blur(12px)` glassmorphism effect
- Shadow appears on scroll for depth cue
- Clean CTA button in nav for conversion
- Responsive hamburger menu on mobile

### Footer
- 4-column grid layout: brand info, services, resources, connect
- Dark background with subtle opacity hierarchy for link importance
- Certification badges in bottom bar

### Buttons & CTAs
- Pill-shaped buttons (full border-radius) with hover lift + shadow
- Three variants: `--primary`, `--outline`, `--ghost`, `--white` (for dark backgrounds)
- Smooth `translateY(-1px)` hover for tactile feel
- Full-width CTA block component with gradient background

### Cards
- Clean border with hover → lift + shadow transition
- Featured card variant with "Most Chosen" badge
- Pricing cards with check-mark feature lists
- Result cards with metric badges (pill-shaped, green tint)

### Forms
- Consistent input styling with focus ring (`box-shadow` glow on `:focus`)
- Proper label hierarchy with required-field indicators
- Textarea with vertical resize

### FAQ Accordion
- Clean expand/collapse with `+` icon rotation
- Max-height animation for smooth open/close
- Single-open behavior (one FAQ open at a time)

### Long-Form Content
- Prose container limited to `720px` for optimal reading width
- Callout blocks with left border accent + green tint background
- Step/process component with numbered circles

### Accessibility
- `:focus-visible` outline on all interactive elements (2px green, 3px offset)
- Semantic HTML: `<header>`, `<nav>`, `<main>`, `<footer>`, `<section>`
- `aria-label` and `aria-expanded` on mobile toggle
- Color contrast meets WCAG AA

### Responsive Design
- 3 breakpoints: `1024px`, `768px`, `480px`
- Grid collapses: 3-col → 2-col → 1-col
- Type scale reduces on mobile (h1 caps at `2.25rem`)
- Touch-friendly targets (min 44px tap areas)

## CSS Architecture

```
assets/
├── style.css     ← Single CSS file with all component styles
└── main.js       ← Mobile nav toggle + sticky header + accordion

Sections in style.css:
  1. CSS Reset
  2. Custom Properties (Design Tokens)
  3. Base Styles
  4. Typography
  5. Layout Utilities (container, grid, section)
  6. Header / Navigation
  7. Buttons (primary, outline, ghost, white, sizes)
  8. Cards (default, featured)
  9. Badges & Metrics
  10. Hero Section
  11. Logo Bar
  12. Feature List
  13. Pricing Features
  14. FAQ Accordion
  15. Testimonial
  16. CTA Block
  17. Dual CTA Cards
  18. Section Headers
  19. Results Cards
  20. Forms
  21. Callouts
  22. Footer
  23. Page Header (inner pages)
  24. Prose (long-form content)
  25. Step / Process
  26. Responsive Breakpoints
```

## How to Extend

### Adding a new page
1. Copy any existing HTML file as a template
2. Keep the `<header>` and `<footer>` blocks identical
3. Use `.page-header` for the top section, then compose with `.section`, `.container`, `.grid`, `.card`, etc.

### Adding a new component
1. Add CSS to `style.css` following the existing naming convention (BEM-like: `.component__element`)
2. Use design tokens from `:root` for colors, spacing, radii, and shadows

### Changing brand colors
Update these three variables in `:root`:
```css
--clr-primary: #0f6d4e;       /* Main green */
--clr-primary-dark: #0a5038;   /* Hover state */
--clr-primary-light: #e8f5ef;  /* Backgrounds / badges */
```

## Running Locally

Just open `index.html` in your browser — no build step required.

Or use a simple server:
```bash
npx serve .
```
