import { AuroraBackground } from '@/components/backgrounds'
import { GrainOverlay } from '@/components/backgrounds'
import { GridBackground } from '@/components/backgrounds'
import { MeshGradient } from '@/components/backgrounds'
import { SpotlightEffect } from '@/components/backgrounds'
import {
  ShimmerButton,
  MagneticButton,
  GlowButton,
  GlassButton,
  GradientBorderButton,
  RippleButton,
} from '@/components/buttons'
import { PremiumButton } from '@/components/buttons'
import {
  TiltCard,
  GlassCard,
  SpotlightCard,
  BentoGrid,
  BentoItem,
  AnimatedBorderCard,
  FeatureCard,
  StepCard,
  TestimonialCard,
} from '@/components/cards'
import {
  GradientText,
  TypewriterText,
  SparkleText,
  BlurRevealText,
  CounterText,
} from '@/components/text'
import { AnimatedTabs } from '@/components/navigation'
import {
  ScrollReveal,
  Marquee,
} from '@/components/animations'
import { Section } from '@/components/layout'
import { SectionHeader, SectionDivider, GlassOrb } from '@/components/templates'
import { ContactForm } from '@/components/forms'

function HeroSection() {
  return (
    <AuroraBackground className="flex min-h-screen items-center justify-center">
      <div className="relative z-10 flex flex-col items-center gap-8 px-6 text-center">
        <ScrollReveal direction="up" delay={0.1}>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-white/70 backdrop-blur-sm">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Production-Ready UI Components
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.2}>
          <h1 className="max-w-4xl text-5xl font-bold tracking-tight sm:text-7xl lg:text-8xl">
            <SparkleText sparkleColor="rgba(139, 92, 246, 0.8)">
              <GradientText
                colors={['#6366f1', '#8b5cf6', '#06b6d4', '#ec4899', '#6366f1']}
                animationSpeed={4}
                className="leading-tight"
              >
                UI Playground
              </GradientText>
            </SparkleText>
          </h1>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.3}>
          <p className="max-w-2xl text-lg text-white/60 sm:text-xl">
            A cutting-edge component library for{' '}
            <TypewriterText
              texts={[
                'modern websites',
                'stunning animations',
                'glass effects',
                'premium design',
              ]}
              speed={80}
              className="text-white font-medium"
            />
          </p>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.4}>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <ShimmerButton>Get Started</ShimmerButton>
            <GlassButton variant="default">Browse Components</GlassButton>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.5}>
          <div className="mt-8 flex items-center gap-12 text-center">
            <div>
              <div className="text-3xl font-bold text-white">
                <CounterText value={42} suffix="+" />
              </div>
              <p className="text-sm text-white/50">Components</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">
                <CounterText value={9} />
              </div>
              <p className="text-sm text-white/50">Categories</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">
                <CounterText value={100} suffix="%" />
              </div>
              <p className="text-sm text-white/50">TypeScript</p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </AuroraBackground>
  )
}

function ButtonsSection() {
  return (
    <Section
      id="buttons"
      title="Buttons"
      subtitle="Interactive buttons with shimmer, magnetic, glow, glass, gradient border, and ripple effects."
    >
      <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
        <ScrollReveal direction="up" delay={0} className="flex flex-col items-center gap-3">
          <ShimmerButton>Shimmer</ShimmerButton>
          <span className="text-xs text-white/40">ShimmerButton</span>
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.05} className="flex flex-col items-center gap-3">
          <MagneticButton>Magnetic</MagneticButton>
          <span className="text-xs text-white/40">MagneticButton</span>
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.1} className="flex flex-col items-center gap-3">
          <GlowButton>Glow</GlowButton>
          <span className="text-xs text-white/40">GlowButton</span>
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.15} className="flex flex-col items-center gap-3">
          <GlassButton>Glass</GlassButton>
          <span className="text-xs text-white/40">GlassButton</span>
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.2} className="flex flex-col items-center gap-3">
          <GradientBorderButton>Gradient</GradientBorderButton>
          <span className="text-xs text-white/40">GradientBorderButton</span>
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.25} className="flex flex-col items-center gap-3">
          <RippleButton>Ripple</RippleButton>
          <span className="text-xs text-white/40">RippleButton</span>
        </ScrollReveal>
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
        <GlowButton variant="outline" glowColor="rgba(6, 182, 212, 0.4)">
          Outline Glow
        </GlowButton>
        <GlassButton variant="accent">Glass Accent</GlassButton>
        <GlassButton variant="danger">Glass Danger</GlassButton>
        <GlowButton variant="ghost">Ghost Glow</GlowButton>
      </div>
    </Section>
  )
}

function CardsSection() {
  return (
    <Section
      id="cards"
      title="Cards"
      subtitle="Tilt, glass, spotlight, animated border, and bento grid card components."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <ScrollReveal direction="up" delay={0}>
          <TiltCard glare className="h-64">
            <div className="flex h-full flex-col justify-between p-6">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white text-lg">
                &#x2728;
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">3D Tilt Card</h3>
                <p className="mt-1 text-sm text-white/50">
                  Hover to see the 3D perspective tilt with glare overlay.
                </p>
              </div>
            </div>
          </TiltCard>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.1}>
          <GlassCard variant="accent" className="h-64">
            <div className="flex h-full flex-col justify-between">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-white text-lg">
                &#x2744;
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Glass Card</h3>
                <p className="mt-1 text-sm text-white/50">
                  Frosted glass with animated gradient border and hover lift.
                </p>
              </div>
            </div>
          </GlassCard>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.2}>
          <SpotlightCard className="h-64">
            <div className="flex h-full flex-col justify-between">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-white text-lg">
                &#x1F4A1;
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Spotlight Card</h3>
                <p className="mt-1 text-sm text-white/50">
                  Mouse-following spotlight with radial gradient highlight.
                </p>
              </div>
            </div>
          </SpotlightCard>
        </ScrollReveal>
      </div>

      <div className="mt-8">
        <ScrollReveal direction="up" delay={0.1}>
          <AnimatedBorderCard className="h-48" colors={['#6366f1', '#06b6d4', '#ec4899', '#6366f1']}>
            <div className="flex h-full items-center justify-center">
              <div className="text-center">
                <h3 className="text-xl font-semibold text-white">Animated Border Card</h3>
                <p className="mt-2 text-sm text-white/50">
                  Rotating conic gradient border with configurable colors and speed.
                </p>
              </div>
            </div>
          </AnimatedBorderCard>
        </ScrollReveal>
      </div>
    </Section>
  )
}

function BentoSection() {
  return (
    <Section
      id="bento"
      title="Bento Grid"
      subtitle="Modern masonry-style grid layout with animated hover effects."
    >
      <BentoGrid cols={4}>
        <BentoItem colSpan={2} rowSpan={2} className="bg-gradient-to-br from-indigo-500/10 to-violet-500/10">
          <div className="flex h-full min-h-[200px] flex-col justify-between">
            <GradientText className="text-2xl font-bold">
              Featured Component
            </GradientText>
            <p className="text-sm text-white/50">
              Bento items support custom column and row spans for flexible layouts.
            </p>
          </div>
        </BentoItem>
        <BentoItem className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10">
          <div className="text-center">
            <div className="text-3xl font-bold text-cyan-400">
              <CounterText value={99.9} suffix="%" decimals={1} />
            </div>
            <p className="mt-1 text-xs text-white/40">Uptime</p>
          </div>
        </BentoItem>
        <BentoItem className="bg-gradient-to-br from-emerald-500/10 to-green-500/10">
          <div className="text-center">
            <div className="text-3xl font-bold text-emerald-400">
              <CounterText value={4.8} decimals={1} />
            </div>
            <p className="mt-1 text-xs text-white/40">Rating</p>
          </div>
        </BentoItem>
        <BentoItem colSpan={2} className="bg-gradient-to-br from-rose-500/10 to-pink-500/10">
          <h4 className="font-semibold text-white">Flexible Grid System</h4>
          <p className="mt-1 text-sm text-white/50">
            Supports configurable columns with responsive col/row spanning.
          </p>
        </BentoItem>
      </BentoGrid>
    </Section>
  )
}

function TextEffectsSection() {
  return (
    <Section
      id="text"
      title="Text Effects"
      subtitle="Animated text components for headlines, counters, and attention-grabbing typography."
    >
      <div className="space-y-16">
        <ScrollReveal direction="up" delay={0}>
          <div className="space-y-3">
            <span className="text-xs font-medium uppercase tracking-wider text-white/30">Gradient Text</span>
            <div>
              <GradientText className="text-4xl font-bold sm:text-5xl">
                Beautiful Gradient Typography
              </GradientText>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.1}>
          <div className="space-y-3">
            <span className="text-xs font-medium uppercase tracking-wider text-white/30">Sparkle Text</span>
            <div>
              <SparkleText sparkleColor="rgba(245, 158, 11, 0.9)" className="text-4xl font-bold text-white sm:text-5xl">
                Sparkling Headlines
              </SparkleText>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.2}>
          <div className="space-y-3">
            <span className="text-xs font-medium uppercase tracking-wider text-white/30">Blur Reveal</span>
            <div>
              <BlurRevealText
                text="Text that reveals from blur to sharp clarity"
                className="text-4xl font-bold text-white sm:text-5xl"
              />
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.3}>
          <div className="space-y-3">
            <span className="text-xs font-medium uppercase tracking-wider text-white/30">Counter Animation</span>
            <div className="flex flex-wrap gap-12">
              <div className="text-center">
                <div className="text-5xl font-bold text-white">
                  <CounterText value={12500} prefix="$" duration={2.5} />
                </div>
                <p className="mt-2 text-sm text-white/40">Revenue</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-white">
                  <CounterText value={847} duration={2} />
                </div>
                <p className="mt-2 text-sm text-white/40">Users</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold text-white">
                  <CounterText value={99.8} suffix="%" decimals={1} duration={2} />
                </div>
                <p className="mt-2 text-sm text-white/40">Satisfaction</p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </Section>
  )
}

function TabsSection() {
  return (
    <Section
      id="tabs"
      title="Navigation & Tabs"
      subtitle="Smooth animated tabs with sliding indicator and content transitions."
    >
      <ScrollReveal direction="up">
        <AnimatedTabs
          tabs={[
            {
              id: 'design',
              label: 'Design',
              content: (
                <GlassCard className="mt-2">
                  <h4 className="text-lg font-semibold text-white">Design System</h4>
                  <p className="mt-2 text-white/60">
                    Built on a cohesive design token system with CSS custom properties, supporting dark mode,
                    glassmorphism, and premium visual effects out of the box.
                  </p>
                </GlassCard>
              ),
            },
            {
              id: 'animation',
              label: 'Animation',
              content: (
                <GlassCard className="mt-2">
                  <h4 className="text-lg font-semibold text-white">Motion Library</h4>
                  <p className="mt-2 text-white/60">
                    Powered by Motion (Framer Motion) for spring physics, scroll-triggered animations,
                    layout animations, and gesture interactions with 60fps performance.
                  </p>
                </GlassCard>
              ),
            },
            {
              id: 'components',
              label: 'Components',
              content: (
                <GlassCard className="mt-2">
                  <h4 className="text-lg font-semibold text-white">30+ Components</h4>
                  <p className="mt-2 text-white/60">
                    Backgrounds, buttons, cards, text effects, navigation, and animation utilities --
                    all TypeScript-first, tree-shakable, and ready for production.
                  </p>
                </GlassCard>
              ),
            },
          ]}
        />
      </ScrollReveal>
    </Section>
  )
}

function BackgroundsSection() {
  return (
    <Section
      id="backgrounds"
      title="Backgrounds"
      subtitle="Atmospheric background effects including grids, mesh gradients, and spotlights."
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <ScrollReveal direction="left" delay={0}>
          <div className="relative h-64 overflow-hidden rounded-xl border border-white/10">
            <GridBackground variant="grid" className="!min-h-0 h-full" color="rgba(99, 102, 241, 0.3)">
              <div className="flex h-full items-center justify-center">
                <span className="text-sm font-medium text-white/60">Grid Pattern</span>
              </div>
            </GridBackground>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right" delay={0}>
          <div className="relative h-64 overflow-hidden rounded-xl border border-white/10">
            <GridBackground variant="dots" className="!min-h-0 h-full" color="rgba(139, 92, 246, 0.4)">
              <div className="flex h-full items-center justify-center">
                <span className="text-sm font-medium text-white/60">Dot Pattern</span>
              </div>
            </GridBackground>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="left" delay={0.1}>
          <div className="relative h-64 overflow-hidden rounded-xl border border-white/10">
            <MeshGradient className="!min-h-0 h-full" colors={['#6366f1', '#8b5cf6', '#ec4899']}>
              <div className="flex h-full items-center justify-center">
                <span className="text-sm font-medium text-white/80">Mesh Gradient</span>
              </div>
            </MeshGradient>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right" delay={0.1}>
          <div className="relative h-64 overflow-hidden rounded-xl border border-white/10">
            <SpotlightEffect className="!min-h-0 h-full" color="rgba(6, 182, 212, 0.2)">
              <div className="flex h-full items-center justify-center">
                <span className="text-sm font-medium text-white/60">Spotlight Effect (hover me)</span>
              </div>
            </SpotlightEffect>
          </div>
        </ScrollReveal>
      </div>
    </Section>
  )
}

function MarqueeSection() {
  const logos = [
    'React', 'TypeScript', 'Tailwind', 'Motion', 'Vite',
    'Next.js', 'Figma', 'Vercel',
  ]

  return (
    <Section id="marquee">
      <div className="space-y-8">
        <ScrollReveal direction="up">
          <p className="text-center text-sm font-medium uppercase tracking-wider text-white/30">
            Trusted Technologies
          </p>
        </ScrollReveal>
        <Marquee speed={25} gap="3rem" className="py-4">
          {logos.map((logo) => (
            <div
              key={logo}
              className="flex items-center gap-3 rounded-lg border border-white/5 bg-white/5 px-6 py-3 text-sm font-medium text-white/50 backdrop-blur-sm mx-2"
            >
              {logo}
            </div>
          ))}
        </Marquee>
        <Marquee speed={20} gap="3rem" direction="right" className="py-4">
          {['Glassmorphism', 'Aurora Effects', '3D Transforms', 'Spring Physics', 'Scroll Animations', 'Micro-interactions'].map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 rounded-full border border-white/10 bg-gradient-to-r from-indigo-500/10 to-violet-500/10 px-5 py-2 text-sm font-medium text-white/60 mx-2"
            >
              {item}
            </div>
          ))}
        </Marquee>
      </div>
    </Section>
  )
}

function TemplateCardsSection() {
  return (
    <Section id="template-cards">
      <SectionHeader
        label="Templates"
        heading="Ready-Made Card Templates"
        subtitle="Production-ready card patterns extracted from real projects. Feature cards, step cards, testimonials, and more."
      />

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <ScrollReveal direction="up" delay={0}>
          <FeatureCard
            icon={<span className="text-2xl">&#x26A1;</span>}
            tag="Performance"
            title="Lightning Fast"
            description="Built with tree-shaking, code splitting, and optimized animations for 60fps on all devices."
          />
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.1}>
          <FeatureCard
            icon={<span className="text-2xl">&#x1F3A8;</span>}
            tag="Design"
            title="Premium Aesthetics"
            description="Glassmorphism, mesh gradients, and spring physics animations for a polished, premium feel."
          />
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.2}>
          <FeatureCard
            icon={<span className="text-2xl">&#x1F527;</span>}
            tag="Developer DX"
            title="TypeScript First"
            description="Full type safety with IntelliSense, auto-complete, and comprehensive prop documentation."
          />
        </ScrollReveal>
      </div>

      <SectionDivider className="my-20" />

      <SectionHeader
        label="Process"
        heading="How It Works"
        subtitle="Simple steps to build stunning interfaces."
      />

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { step: 1, title: 'Install', description: 'Add the package to your project with npm or yarn.' },
          { step: 2, title: 'Import', description: 'Import components and the styles.css file.' },
          { step: 3, title: 'Compose', description: 'Combine components to build your page sections.' },
          { step: 4, title: 'Ship', description: 'Deploy with confidence, production-ready out of the box.' },
        ].map((item, i) => (
          <ScrollReveal key={item.step} direction="up" delay={i * 0.1}>
            <StepCard step={item.step} title={item.title} description={item.description} />
          </ScrollReveal>
        ))}
      </div>
    </Section>
  )
}

function TestimonialsSection() {
  return (
    <Section id="testimonials">
      <SectionHeader
        label="Testimonials"
        heading="What People Say"
        subtitle="Real feedback from developers using the library."
      />

      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <ScrollReveal direction="up" delay={0}>
          <TestimonialCard
            quote="The glass effects and animations are incredible. Saved us weeks of custom CSS work."
            author="Sarah Chen"
            rating={5}
          />
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.1}>
          <TestimonialCard
            quote="Best component library for modern landing pages. The TypeScript support is flawless."
            author="Alex Rivera"
            rating={5}
          />
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.2}>
          <TestimonialCard
            quote="We ship client sites 3x faster now. The premium design quality speaks for itself."
            author="David Park"
            rating={5}
          />
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.3}>
          <TestimonialCard
            quote="Finally a library that nails both animation performance and visual quality."
            author="Maya Johnson"
            rating={4}
          />
        </ScrollReveal>
      </div>
    </Section>
  )
}

function PremiumButtonsSection() {
  return (
    <Section id="premium-buttons">
      <SectionHeader
        label="Premium CTAs"
        heading="Premium Buttons"
        subtitle="High-end button styles for hero sections, CTAs, and landing pages."
      />

      <div className="mt-16 flex flex-wrap items-center justify-center gap-8">
        <ScrollReveal direction="up" delay={0}>
          <div className="flex flex-col items-center gap-3">
            <PremiumButton variant="dark" size="lg">Get Started Now</PremiumButton>
            <span className="text-xs text-white/40">Dark / Large</span>
          </div>
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.1}>
          <div className="flex flex-col items-center gap-3">
            <PremiumButton variant="light">Learn More</PremiumButton>
            <span className="text-xs text-white/40">Light / Medium</span>
          </div>
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.2}>
          <div className="flex flex-col items-center gap-3">
            <PremiumButton variant="glass">Contact Us</PremiumButton>
            <span className="text-xs text-white/40">Glass / Medium</span>
          </div>
        </ScrollReveal>
        <ScrollReveal direction="up" delay={0.3}>
          <div className="flex flex-col items-center gap-3">
            <PremiumButton variant="dark" size="sm">Small CTA</PremiumButton>
            <span className="text-xs text-white/40">Dark / Small</span>
          </div>
        </ScrollReveal>
      </div>
    </Section>
  )
}

function ContactSection() {
  return (
    <Section id="contact">
      <SectionHeader
        label="Contact"
        heading="Get in Touch"
        subtitle="A ready-to-use contact form component with light and dark variants."
      />

      <div className="mt-16 relative max-w-lg mx-auto">
        <GlassOrb className="-top-20 -right-20" size="200px" color="rgba(99, 102, 241, 0.08)" />
        <GlassOrb className="-bottom-20 -left-20" size="250px" color="rgba(139, 92, 246, 0.06)" />
        <ContactForm
          variant="dark"
          submitLabel="Send Message"
          onSubmit={(data) => console.log('Form submitted:', data)}
        />
      </div>
    </Section>
  )
}

function FooterSection() {
  return (
    <footer className="border-t border-white/5 py-12 text-center">
      <div className="mx-auto max-w-7xl px-6">
        <GradientText className="text-lg font-semibold">
          UI Playground
        </GradientText>
        <p className="mt-2 text-sm text-white/30">
          Built with React, TypeScript, Tailwind CSS, and Motion.
        </p>
        <p className="mt-1 text-xs text-white/20">
          Your premium component toolkit for next-level web experiences.
        </p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="relative min-h-screen bg-[var(--color-bg)] text-[var(--color-text-primary)]">
      <GrainOverlay opacity={0.03} />

      <HeroSection />

      <div className="relative">
        <ButtonsSection />
        <PremiumButtonsSection />
        <CardsSection />
        <TemplateCardsSection />
        <BentoSection />
        <TestimonialsSection />
        <TextEffectsSection />
        <BackgroundsSection />
        <TabsSection />
        <ContactSection />
        <MarqueeSection />
        <FooterSection />
      </div>
    </div>
  )
}
