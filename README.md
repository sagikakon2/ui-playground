# UI Playground

A cutting-edge UI component library for building premium, modern websites. Built with React, TypeScript, Tailwind CSS v4, and Motion (Framer Motion).

## Tech Stack

- **React 19** with TypeScript
- **Tailwind CSS v4** for utility-first styling
- **Motion** (Framer Motion) for animations and interactions
- **Vite** for fast development and builds

## Getting Started

```bash
npm install
npm run dev
```

## Component Library

### Backgrounds (6 components)

| Component | Description |
|-----------|-------------|
| `AuroraBackground` | Animated aurora/northern lights with flowing gradients |
| `GridBackground` | Grid, dots, or lines pattern with radial fade mask |
| `SpotlightEffect` | Mouse-following spotlight with soft glow |
| `ParticlesBackground` | Floating animated particles/orbs |
| `GrainOverlay` | Subtle noise/grain texture via SVG feTurbulence |
| `MeshGradient` | Animated mesh gradient with morphing color blobs |

### Buttons (6 components)

| Component | Description |
|-----------|-------------|
| `ShimmerButton` | Animated diagonal shimmer/shine sweep |
| `MagneticButton` | Magnetically attracts toward cursor on hover |
| `GlowButton` | Pulsing glow border/shadow with hover intensify |
| `GlassButton` | Glassmorphism with frosted glass and blur |
| `GradientBorderButton` | Rotating conic-gradient animated border |
| `RippleButton` | Click ripple effect expanding from click point |

### Cards (5 components)

| Component | Description |
|-----------|-------------|
| `TiltCard` | 3D perspective tilt responding to mouse with optional glare |
| `GlassCard` | Frosted glass with animated gradient border and hover lift |
| `SpotlightCard` | Spotlight glow that follows cursor within the card |
| `BentoGrid` / `BentoItem` | Modern bento grid layout with hover animations |
| `AnimatedBorderCard` | Rotating conic-gradient border animation |

### Text Effects (6 components)

| Component | Description |
|-----------|-------------|
| `GradientText` | Animated gradient-shifting text colors |
| `TextReveal` | Character/word/line stagger reveal animation |
| `TypewriterText` | Typewriter effect cycling through text strings |
| `SparkleText` | Text with randomly appearing sparkle particles |
| `BlurRevealText` | Words revealing from blur to sharp clarity |
| `CounterText` | Animated number counter with spring interpolation |

### Navigation (3 components)

| Component | Description |
|-----------|-------------|
| `FloatingDock` | macOS-style dock with magnification on hover |
| `AnimatedNavbar` | Scroll-responsive navbar with glass effect |
| `AnimatedTabs` | Tabs with smooth sliding indicator via layoutId |

### Animations (5 components)

| Component | Description |
|-----------|-------------|
| `ScrollReveal` | Viewport-triggered reveal from any direction |
| `Marquee` | Infinite horizontal scrolling ticker |
| `StaggerContainer` | Staggered child animation container |
| `MorphingShape` | SVG blob that morphs between shapes |
| `ParallaxScroll` | Parallax scrolling at configurable speeds |

### Layout (1 component)

| Component | Description |
|-----------|-------------|
| `Section` | Consistent section wrapper with title/subtitle |

## Usage

```tsx
import {
  ShimmerButton,
  GlassCard,
  GradientText,
  ScrollReveal,
} from '@/components'

function MyPage() {
  return (
    <ScrollReveal direction="up">
      <GlassCard>
        <GradientText className="text-4xl font-bold">
          Hello World
        </GradientText>
        <ShimmerButton>Get Started</ShimmerButton>
      </GlassCard>
    </ScrollReveal>
  )
}
```

## Design Tokens

The library uses CSS custom properties defined in `src/index.css` via Tailwind's `@theme` directive:

- **Colors**: `--color-bg`, `--color-surface`, `--color-accent`, `--color-cyan`, `--color-violet`, `--color-rose`, `--color-amber`, `--color-emerald`
- **Typography**: `--font-sans` (Inter), `--font-mono` (JetBrains Mono)
- **Easing**: `--ease-spring`, `--ease-smooth`, `--ease-out-expo`
- **Utilities**: `.glass`, `.glass-strong`, `.noise`, `.glow`, `.glow-text`, `.text-gradient`

## Project Structure

```
src/
├── components/
│   ├── animations/     # ScrollReveal, Marquee, Stagger, Morph, Parallax
│   ├── backgrounds/    # Aurora, Grid, Spotlight, Particles, Grain, Mesh
│   ├── buttons/        # Shimmer, Magnetic, Glow, Glass, GradientBorder, Ripple
│   ├── cards/          # Tilt, Glass, Spotlight, BentoGrid, AnimatedBorder
│   ├── layout/         # Section
│   ├── navigation/     # FloatingDock, AnimatedNavbar, AnimatedTabs
│   ├── text/           # Gradient, Reveal, Typewriter, Sparkle, BlurReveal, Counter
│   └── index.ts        # Barrel export for all components
├── lib/
│   └── utils.ts        # cn() utility (clsx + tailwind-merge)
├── index.css           # Design tokens and global styles
├── App.tsx             # Showcase demo page
└── main.tsx            # Entry point
```

## License

MIT
