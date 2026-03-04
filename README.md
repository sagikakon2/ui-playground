# UI Playground

A cutting-edge, agnostic UI component library for building premium modern websites. Pure design utilities -- no opinions on content, layout, or business logic. Built with React, TypeScript, Tailwind CSS v4, and Motion.

## Tech Stack

- **React 19** with TypeScript
- **Tailwind CSS v4** for utility-first styling
- **Motion** (Framer Motion) for animations and interactions
- **Vite** for fast development and builds
- **tsup** for library bundling

## Install

```bash
npm install @sagikakon2/ui-playground
```

```tsx
import { ShimmerButton, GlassCard, GradientText } from '@sagikakon2/ui-playground'
import '@sagikakon2/ui-playground/styles.css'
```

## Development

```bash
npm install
npm run dev        # Demo showcase
npm run build:lib  # Build library
```

## Component Library (43 components)

### Backgrounds (6)

| Component | Description |
|-----------|-------------|
| `AuroraBackground` | Animated aurora/northern lights with flowing gradients |
| `GridBackground` | Grid, dots, or lines pattern with radial fade mask |
| `SpotlightEffect` | Mouse-following spotlight with soft glow |
| `ParticlesBackground` | Floating animated particles/orbs |
| `GrainOverlay` | Subtle noise/grain texture via SVG feTurbulence |
| `MeshGradient` | Animated mesh gradient with morphing color blobs |

### Buttons (7)

| Component | Description |
|-----------|-------------|
| `ShimmerButton` | Animated diagonal shimmer/shine sweep |
| `MagneticButton` | Magnetically attracts toward cursor on hover |
| `GlowButton` | Pulsing glow border/shadow, variants: default/outline/ghost |
| `GlassButton` | Glassmorphism with frosted blur, variants: default/accent/danger |
| `GradientBorderButton` | Rotating conic-gradient animated border |
| `RippleButton` | Click ripple effect expanding from click point |
| `PremiumButton` | High-end pill CTA, variants: dark/light/glass, sizes: sm/md/lg |

### Cards (9)

| Component | Description |
|-----------|-------------|
| `TiltCard` | 3D perspective tilt responding to mouse with optional glare |
| `GlassCard` | Frosted glass with animated gradient border and hover lift |
| `SpotlightCard` | Spotlight glow that follows cursor within the card |
| `BentoGrid` / `BentoItem` | Modern bento grid layout with hover animations |
| `AnimatedBorderCard` | Rotating conic-gradient border animation |
| `FeatureCard` | Icon + tag + title + description card, light/dark variants |
| `StepCard` | Numbered step card (01, 02...), light/dark variants |
| `ProductCard` | Image + overlay + badge + CTA slot, light/dark variants |
| `TestimonialCard` | Quote + author + star rating card, light/dark variants |

### Text Effects (6)

| Component | Description |
|-----------|-------------|
| `GradientText` | Animated gradient-shifting text colors |
| `TextReveal` | Character/word/line stagger reveal animation |
| `TypewriterText` | Typewriter effect cycling through text strings |
| `SparkleText` | Text with randomly appearing sparkle particles |
| `BlurRevealText` | Words revealing from blur to sharp clarity |
| `CounterText` | Animated number counter with spring interpolation |

### Navigation (4)

| Component | Description |
|-----------|-------------|
| `FloatingDock` | macOS-style dock with magnification on hover |
| `AnimatedNavbar` | Scroll-responsive navbar with glass effect |
| `AnimatedTabs` | Tabs with smooth sliding indicator via layoutId |
| `FloatingActionButton` | Fixed FAB with pulse animation, configurable position/color |

### Animations (6)

| Component | Description |
|-----------|-------------|
| `ScrollReveal` | Viewport-triggered reveal from any direction |
| `Marquee` | Infinite horizontal scrolling ticker |
| `StaggerContainer` | Staggered child animation container |
| `MorphingShape` | SVG blob that morphs between shapes |
| `ParallaxScroll` | Parallax scrolling at configurable speeds |
| `Carousel` | Snap-scroll carousel with dot indicators and arrows |

### Templates (3)

| Component | Description |
|-----------|-------------|
| `SectionHeader` | Label + heading + subtitle with scroll animation |
| `SectionDivider` | Gradient line divider (transparent -> accent -> transparent) |
| `GlassOrb` | Decorative floating gradient circle for background depth |

### Forms (1)

| Component | Description |
|-----------|-------------|
| `ContactForm` | Styled form with configurable fields, light/dark variants |

### Layout (1)

| Component | Description |
|-----------|-------------|
| `Section` | Consistent section wrapper with title/subtitle |

### Utilities

| Export | Description |
|--------|-------------|
| `cn()` | Class name merge utility (clsx + tailwind-merge) |

## CSS Utilities

The library ships CSS utility classes via `styles.css`:

| Class | Description |
|-------|-------------|
| `.glass` | Dark theme glass effect (blur + border) |
| `.glass-strong` | Stronger dark glass effect |
| `.glass-light` | Light theme glass effect |
| `.glass-light-strong` | Stronger light glass effect |
| `.glass-highlight` | Specular highlight top border |
| `.card-hover-glow` | Accent gradient glow on hover |
| `.noise` | Subtle SVG noise texture overlay |
| `.glow` | Box shadow glow effect |
| `.glow-text` | Text shadow glow effect |
| `.text-gradient` | Background-clip text gradient |
| `.scrollbar-hide` | Hide scrollbar for overflow containers |

## Design Tokens

CSS custom properties defined via Tailwind's `@theme`:

- **Colors**: `--color-bg`, `--color-surface`, `--color-accent`, `--color-cyan`, `--color-violet`, `--color-rose`, `--color-amber`, `--color-emerald`
- **Typography**: `--font-sans` (Inter), `--font-mono` (JetBrains Mono)
- **Easing**: `--ease-spring`, `--ease-smooth`, `--ease-out-expo`

## Project Structure

```
src/
├── components/
│   ├── animations/     # ScrollReveal, Marquee, Stagger, Morph, Parallax, Carousel
│   ├── backgrounds/    # Aurora, Grid, Spotlight, Particles, Grain, Mesh
│   ├── buttons/        # Shimmer, Magnetic, Glow, Glass, GradientBorder, Ripple, Premium
│   ├── cards/          # Tilt, Glass, Spotlight, Bento, AnimatedBorder, Feature, Step, Product, Testimonial
│   ├── forms/          # ContactForm
│   ├── layout/         # Section
│   ├── navigation/     # FloatingDock, AnimatedNavbar, AnimatedTabs, FloatingActionButton
│   ├── templates/      # SectionHeader, SectionDivider, GlassOrb
│   ├── text/           # Gradient, Reveal, Typewriter, Sparkle, BlurReveal, Counter
│   └── index.ts        # Barrel export
├── lib/
│   └── utils.ts        # cn() utility
├── styles.css          # Design tokens + CSS utilities (ships with npm)
├── index.ts            # Library entry point
├── index.css           # Demo app styles (imports Tailwind + styles.css)
├── App.tsx             # Demo showcase page
└── main.tsx            # Demo entry point
```

## License

MIT
