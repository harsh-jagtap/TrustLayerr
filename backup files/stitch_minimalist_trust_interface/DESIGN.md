---
name: SaaS Precision
colors:
  surface: '#fbf8ff'
  surface-dim: '#d9d9e7'
  surface-bright: '#fbf8ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f2ff'
  surface-container: '#ededfb'
  surface-container-high: '#e7e7f5'
  surface-container-highest: '#e1e1ef'
  on-surface: '#191b25'
  on-surface-variant: '#434656'
  inverse-surface: '#2e303a'
  inverse-on-surface: '#f0effe'
  outline: '#737688'
  outline-variant: '#c3c5d9'
  surface-tint: '#004ced'
  primary: '#003ec7'
  on-primary: '#ffffff'
  primary-container: '#0052ff'
  on-primary-container: '#dfe3ff'
  inverse-primary: '#b7c4ff'
  secondary: '#565e74'
  on-secondary: '#ffffff'
  secondary-container: '#dae2fd'
  on-secondary-container: '#5c647a'
  tertiary: '#6f4500'
  on-tertiary: '#ffffff'
  tertiary-container: '#905a00'
  on-tertiary-container: '#ffdfbe'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dde1ff'
  primary-fixed-dim: '#b7c4ff'
  on-primary-fixed: '#001452'
  on-primary-fixed-variant: '#0038b6'
  secondary-fixed: '#dae2fd'
  secondary-fixed-dim: '#bec6e0'
  on-secondary-fixed: '#131b2e'
  on-secondary-fixed-variant: '#3f465c'
  tertiary-fixed: '#ffddb8'
  tertiary-fixed-dim: '#ffb95f'
  on-tertiary-fixed: '#2a1700'
  on-tertiary-fixed-variant: '#653e00'
  background: '#fbf8ff'
  on-background: '#191b25'
  surface-variant: '#e1e1ef'
  deep-navy: '#0F172A'
  electric-blue: '#0052FF'
  vibrant-orange: '#F59E0B'
  slate-gray: '#64748B'
  ice-blue: '#F8FAFC'
typography:
  headline-xl:
    fontFamily: Hanken Grotesk
    fontSize: 60px
    fontWeight: '800'
    lineHeight: 72px
    letterSpacing: -0.02em
  headline-xl-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 36px
    fontWeight: '800'
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  section-padding: 80px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

The brand identity focuses on reliability, transparency, and high-performance technology. It is designed for enterprise and B2B SaaS users who value efficiency and data-driven clarity.

The visual style is **Corporate / Modern** with a strong leaning toward **Minimalism**. It uses a "SaaS-native" aesthetic characterized by high-contrast primary actions, refined typography, and generous negative space to reduce cognitive load. Visual interest is generated through purposeful use of vibrant accent colors against a backdrop of deep, sophisticated neutrals. Layouts are strictly organized, reflecting the "layer" concept in the brand name—structured, secure, and methodical.

## Colors

The palette is anchored by **Electric Blue**, a high-vibrancy primary color that signals action and innovation. This is balanced by **Deep Navy**, used for primary headings and navigation to instill a sense of institutional trust.

**Vibrant Orange** is used sparingly as a tertiary accent for critical status indicators or specific calls-to-motion, ensuring they pop against the cooler primary tones. The neutral foundation relies on **Ice Blue** surfaces and **Slate Gray** body text to maintain a crisp, clean appearance that avoids the harshness of pure black-on-white.

## Typography

This design system utilizes a high-contrast typographic hierarchy to guide users through complex data. 

**Hanken Grotesk** serves as the display face, chosen for its sharp, modern geometry and professional weight. **Inter** is the workhorse for body content, ensuring maximum legibility across all screen densities. **JetBrains Mono** is introduced for "eyebrow" labels and technical metadata, reinforcing the system's "smart technology" narrative with a precise, monospaced aesthetic. Headlines use tight letter-spacing for a confident, editorial feel.

## Layout & Spacing

The layout follows a **Fixed Grid** model for desktop (12 columns) and a fluid model for mobile (4 columns). A strict 8px base unit governs all spacing, ensuring vertical rhythm.

Large section paddings (80px+) are used to separate major product categories, creating the "premium" feel requested. Content is often center-aligned for hero sections and feature introductions to emphasize the brand's directness, while detailed feature breakdowns utilize a staggered asymmetrical grid to keep the eye moving through the information.

## Elevation & Depth

Hierarchy is established through **Tonal Layers** and subtle **Ambient Shadows**. Surfaces are primarily flat, but interactive cards and modals use a very soft, multi-layered shadow with a tiny hint of the primary blue tinted into the shadow color.

- **Level 0 (Background):** Ice Blue (#F8FAFC).
- **Level 1 (Cards/Surface):** Pure White (#FFFFFF) with a 1px border (#E2E8F0).
- **Level 2 (Hover/Active):** Pure White with an ambient shadow (0px 10px 30px rgba(0, 82, 255, 0.08)).

Glassmorphism is used exclusively for the global navigation header to maintain context while scrolling through high-density content.

## Shapes

The shape language is modern and approachable without being overly playful. A standard **Rounded** (0.5rem) corner radius is applied to primary UI elements like buttons and input fields. Larger containers like product cards and dashboard modules utilize `rounded-xl` (1.5rem) to soften the layout and create a sophisticated, "app-like" feel within the browser.

## Components

### Buttons
- **Primary:** Electric Blue background, white text, 12px horizontal padding. On hover, darken background slightly and apply a soft glow shadow.
- **Secondary:** Transparent background, Deep Navy border (1.5px), Navy text.
- **Tertiary:** Text-only, Primary Blue, with a JetBrains Mono "->" suffix for movement.

### Cards
Cards should be used to encapsulate product features. They feature a white background, `rounded-xl` corners, and a 1px border. Feature icons within cards should use a light blue circular backdrop (10% opacity of Primary Blue).

### Eyebrow Labels
Always styled using `label-caps`. These sit above H2 or H3 titles to provide context (e.g., "WELCOME!", "OUR PRODUCTS").

### Input Fields
Minimalist styling: 1px light gray border, 0.5rem roundedness. On focus, the border transitions to Primary Blue with a 3px light blue outer glow.

### Lists
Feature lists use custom checkmark icons in Primary Blue. The text is `body-md` Slate Gray for high legibility against white backgrounds.