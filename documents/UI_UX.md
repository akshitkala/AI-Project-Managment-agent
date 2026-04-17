**ClientIQ**

UI/UX Design Specification

Minimalist Modern Design System • v2.0

# 1\. Design Philosophy

ClientIQ uses the Minimalist Modern design system: clarity through structure, character through bold detail. Every screen is executed on a fundamental tension — restraint in quantity, confidence in execution.

The Electric Blue gradient (#0052FF → #4D7CFF) is the heartbeat. It appears on primary buttons, icon backgrounds, gradient text highlights, and featured elements. It appears rarely — so when it does, it commands attention.

# 2\. Design Tokens

## 2.1 Color system

| Token | Value | Usage |
| --- | --- | --- |
| background | #FAFAFA | Primary canvas. Warm off-white, reduces eye strain. |
| foreground | #0F172A | Primary text. Deep slate. Also: inverted section backgrounds. |
| muted | #F1F5F9 | Secondary surfaces, card backgrounds, subtle fills. |
| muted-foreground | #64748B | Secondary text, descriptions, metadata. |
| accent | #0052FF | Primary action: CTAs, links, highlights, icon backgrounds. |
| accent-secondary | #4D7CFF | Gradient endpoint. Used with accent for all gradient effects. |
| accent-foreground | #FFFFFF | Text on accent backgrounds. Always white. |
| border | #E2E8F0 | Card borders and dividers. Subtle. |
| card | #FFFFFF | Elevated surfaces. Pure white for maximum lift against background. |

**Signature gradient**

background: linear-gradient(135deg, #0052FF, #4D7CFF)

Use on: primary buttons, icon containers, featured card borders, gradient text, CTA sections.

Never use flat #0052FF where the gradient can fit. The gradient has more life.

## 2.2 Typography

| Element | Font | Size | Weight | Usage |
| --- | --- | --- | --- | --- |
| Hero headline | Calistoga (serif) | 5.25rem | Normal | Page hero H1. Last key word gets gradient text treatment. |
| Section headlines | Calistoga (serif) | 3.25rem | Normal | H2 on landing page sections. One word gets gradient text. |
| Card titles | Inter (sans) | 1.25rem–1.5rem | 600 | Dashboard cards, detail page headers. |
| Body text | Inter (sans) | 1rem–1.125rem | 400 | All descriptions, notes, paragraph content. |
| Section labels | JetBrains Mono | 12px | 400 | Pill badges above section headlines. UPPERCASE + 0.15em tracking. |
| UI labels | Inter (sans) | 14px | 500 | Form labels, metadata, timestamps. |
| Code/technical | JetBrains Mono | 14px | 400 | Extracted JSON, topic tags, source labels. |

**Gradient text rule**

Apply gradient text to exactly ONE key word in each Calistoga headline.

Never apply it to whole sentences. Scarcity = impact.

CSS: background: linear-gradient(to right, #0052FF, #4D7CFF); -webkit-background-clip: text; color: transparent;

## 2.3 Spacing + Layout

| Section padding | py-28 → py-44 (generous vertical breathing room) |
| --- | --- |
| Container width | max-w-6xl (72rem), centered with mx-auto |
| Card padding | p-6 (standard), p-8–p-10 (featured) |
| Grid gaps | gap-5 to gap-8 between grid items |
| Hero grid | grid-cols-[1.1fr_0.9fr] — left-heavy asymmetry |

# 3\. Page-by-Page Specification

## 3.1 Landing Page (/)

Six sections. Public. No auth required. Fast static render.

### Section 1 — Hero

| Layout | Asymmetric 2-column: 1.1fr (text) / 0.9fr (graphic). On mobile: single column, hide graphic. |
| --- | --- |
| Headline | Calistoga, 5.25rem, tight leading (1.05). Example: "Your client brain, always online." — "always" gets gradient text + underline bar. |
| Subheadline | Inter, 1.125rem, muted-foreground, max-w-lg, line-height 1.75. |
| Primary CTA | Gradient button: "Start for free →". Arrow translates right on hover. Lifts + shadow-accent on hover. |
| Secondary CTA | Ghost button: "See how it works". No background, muted-foreground text. |
| Section label | JetBrains Mono pill above headline: dot + "CLIENT INTELLIGENCE PLATFORM". |
| Hero graphic | Abstract composition: rotating dashed ring (60s), 2 floating mini-cards (4–5s bobbing ±10px), dot grid 3×3, corner accent block in solid #0052FF. |
| Background | Radial glow from accent at 6% opacity at top-right corner. |

### Section 2 — Problem (inverted)

| Background | foreground color (#0F172A) — inverted section. White text on dark. Dot-pattern texture at 3% opacity. |
| --- | --- |
| Layout | 3 stat/problem cards in a row. Each: large number or icon, short headline, 1-sentence description. |
| Numbers | Gradient text treatment on the stats. E.g. "23 min" (average pre-call prep time), "67%" (notes lost), "3× faster" (with ClientIQ). |
| Radial glow | Accent color at 4% opacity, positioned bottom-left of the section. |

### Section 3 — Features

| Layout | 3-column grid. First card spans full width on mobile. |
| --- | --- |
| Cards | White card, rounded-2xl, shadow-md. Hover: shadow-xl, subtle gradient overlay appears (accent/3 → transparent). |
| Icon containers | Gradient background (accent → accent-secondary), rounded-xl, 48×48px. Icon inside in white. |
| Feature 1 | AI Chat Memory — "Ask anything. Get answers from your own notes." |
| Feature 2 | Smart Logging — "One note. Fully structured. Stored forever." |
| Feature 3 | Client Health Scores — "Know which clients need attention before they do." |

### Section 4 — How It Works

| Background | muted (#F1F5F9). Light but distinct from hero. |
| --- | --- |
| Layout | 3 horizontal steps connected by arrow badges. On mobile: vertical stack. |
| Steps | 1. Log a note (10 seconds). 2. Memory is stored. 3. Ask anything. |
| Connectors | Small circular badges with → arrow, accent background, positioned between steps. |
| Section label | JetBrains Mono pill: "HOW IT WORKS". |

### Section 5 — Pricing

| Layout | 2 cards side by side. Center-aligned. Featured card (Pro) floats above sibling. |
| --- | --- |
| Free tier | White card, standard border, shadow-md. "Free — Up to 3 clients." |
| Pro tier | Gradient border (2px technique: outer div with gradient background, inner white div). Floats via -translate-y-4. Badge: "Most Popular" in gradient background. |
| CTA buttons | Pro tier: gradient primary button. Free tier: outline button. |

### Section 6 — Final CTA

| Background | Inverted dark (#0F172A) with dot pattern + radial glow. |
| --- | --- |
| Headline | Calistoga large. "Start knowing your clients better." — "knowing" in gradient text. |
| Input + button | Email input + "Get started" button side by side. On mobile: stacked. |

## 3.2 Login Page (/login)

| Layout | Centered card on light background. max-w-md. Clean. |
| --- | --- |
| Card | White, rounded-2xl, shadow-xl, p-8. Logo + product name at top. |
| Toggle | Tabs or link toggle: "Sign in" ↔ "Create account". |
| Inputs | height h-12, rounded-xl, focus ring in accent. Email + password. |
| Primary button | Full-width gradient button. Text: "Sign in" or "Create account". |
| Error states | Red inline text below the relevant input. No toast. |
| Background | Subtle radial gradient of accent at 5% opacity at center, on muted background. |

## 3.3 Dashboard (/dashboard)

| Layout | Full page. Top navbar + main content area. |
| --- | --- |
| Navbar | Logo left. **Center global search bar (rounded-full, border, search icon)**. User email right. "Add client" button (gradient) right. Sign out ghost link. |
| Client grid | 3 columns desktop (lg:grid-cols-3), 2 tablet, 1 mobile. gap-6. |
| ClientCard | White card, rounded-2xl, shadow-md → shadow-xl on hover, p-6. Hover lifts (-translate-y-1). Contains: client name (Inter 600 1.25rem), company (muted-foreground), project type pill (accent/10 background, accent text), health badge, last contact date, "Chat →" button. |
| Health badge | Pill shape. Green (#057A55 text on #DEF7EC bg), Amber (#92400E on #FEF3C7), Red (#9B1C1C on #FDE8E8). Score number inside. |
| Empty state | Centered illustration (simple SVG), headline "No clients yet.", subtext, gradient "Add your first client" button. |
| Page heading | Section label pill + Calistoga headline "Your Clients". Right-aligned item count. |

## 3.4 Client Detail Page (/dashboard/clients/\[id\])

| Layout | Two-column: left 60% (timeline + log), right 40% (AI chat). On mobile: tabs to switch. |
| --- | --- |
| Page header | Client name (Calistoga 2rem), company badge, project type, health badge, edit/delete icons. |
| Left panel — LogInput | Textarea (min-height 80px, rounded-xl, focus ring accent). Source label input. Submit button (gradient). **Verification phase**: after submit, textarea is replaced by editable pills (Topic, Deadline, Sentiment) + "Confirm Save" button. |
| Left panel — Timeline | Scrollable list. Each entry: timestamp (small, muted), source label (mono badge), raw note text, extracted topic (accent pill), sentiment indicator (small colored dot). Newest at top. |
| Right panel — ChatPanel | Header: "Ask about [Client Name]". **Persistence**: loads previous messages from Supabase on mount. Message area (scrollable). User messages: right-aligned, gradient background. AI messages: left-aligned, muted background. Typing indicator: 3 animated dots. Input: fixed at bottom. |

## 3.5 New / Edit Client Form

| Layout | Centered, max-w-lg, white card, p-8, rounded-2xl, shadow-xl. |
| --- | --- |
| Fields | Name (required), Company, Email, Project type (text input), Project status (select: active/paused/completed), Notes (textarea). |
| Actions | "Save client" gradient button. "Cancel" ghost button. On edit: "Delete client" red outline button with confirmation dialog. |

# 4\. Component Library

## 4.1 Button variants

| Variant | Background | Text | Hover | Usage |
| --- | --- | --- | --- | --- |
| Primary | Gradient #0052FF→#4D7CFF | White | Lift -0.5, shadow-accent-lg, brightness+10% | Main CTAs, submit forms |
| Secondary | Transparent, border border-color | foreground | Border accent/30, shadow-sm | Alternative actions |
| Ghost | Transparent, no border | muted-foreground → foreground | Background muted/50 | Nav links, cancel |
| Danger | Transparent, border red-200 | red | Border red-400, bg red-50 | Delete actions |

## 4.2 Section label badge

<div class="inline-flex items-center gap-3 rounded-full

border border-\[#0052FF\]/30 bg-\[#0052FF\]/5 px-5 py-2">

<span class="h-2 w-2 rounded-full bg-\[#0052FF\] animate-pulse" />

<span class="font-mono text-xs uppercase tracking-\[0.15em\] text-\[#0052FF\]">

Section Name

</span>

</div>

## 4.3 Featured card (gradient border technique)

<div class="rounded-2xl bg-gradient-to-br from-\[#0052FF\] via-\[#4D7CFF\] to-\[#0052FF\] p-\[2px\]">

<div class="h-full w-full rounded-\[14px\] bg-white p-8">

{/\* card content \*/}

</div>

</div>

## 4.4 Gradient text

// Tailwind + custom class

.gradient-text {

background: linear-gradient(to right, #0052FF, #4D7CFF);

\-webkit-background-clip: text;

background-clip: text;

color: transparent;

}

# 5\. Animation Reference

| Element | Animation | Duration | Easing | Notes |
| --- | --- | --- | --- | --- |
| Hero rotating ring | rotate 0→360deg, infinite | 60s | linear | Never stops. Glacially slow. Dashed border. |
| Hero floating cards | translateY 0→-10px→0, infinite | 5s / 4s | ease-in-out | Two cards staggered. ±10px amplitude. |
| Pulsing badge dot | scale 1→1.3→1, opacity 1→0.7→1, infinite | 2s | ease-in-out | Section label dots. |
| Card hover lift | translateY 0→-4px | 300ms | ease-out | ClientCard on hover. |
| Button hover | translateY 0→-2px, shadow deepen | 200ms | ease-out | All primary buttons. |
| Page entrance | opacity 0→1, translateY 28→0 | 700ms | custom [0.16,1,0.3,1] | Framer Motion. once: true. |
| Staggered children | each child delays 0.1s | 700ms | custom [0.16,1,0.3,1] | Feature cards, steps, pricing. |
| Chat typing dots | opacity + scale pulse, staggered | 600ms | ease-in-out | 3 dots, 0.15s stagger. |

**Reduced motion**

Wrap all continuous animations in @media (prefers-reduced-motion: no-preference).

Entrance animations may remain — they are a single, gentle, one-time movement.

The rotating ring and floating cards must be paused when reduced motion is preferred.

# 6\. Responsive Behaviour

| Screen | Hero | Dashboard grid | Client detail | Navigation |
| --- | --- | --- | --- | --- |
| Mobile (<640px) | Single column. Hero graphic hidden. CTAs full width. | 1 column. | Tabs: Timeline | Chat. Full screen panels. | Hamburger menu or bottom bar. |
| Tablet (640–1024px) | Single column. Smaller graphic optional. | 2 columns. | Side by side at 50/50. | Top navbar, condensed. |
| Desktop (>1024px) | Asymmetric 1.1fr/0.9fr. Full animated graphic. | 3 columns. | 60/40 split with both panels visible. | Full top navbar. |

# 7\. Accessibility

*   All text meets WCAG AA contrast. #0052FF on #FFFFFF = 4.5:1+.
*   Focus rings: ring-2 ring-\[#0052FF\] ring-offset-2 on all interactive elements.
*   Touch targets: minimum 44px height. All buttons use h-12 (48px) minimum.
*   Semantic HTML: nav, main, section, article elements used correctly.
*   Alt text on all images and SVG elements. aria-label on icon-only buttons.
*   Chat messages: aria-live="polite" region for screen reader announcements.
*   Form inputs: always have associated labels. Error messages linked via aria-describedby.

# 8\. Implementation Notes

## 8.1 Font setup (app/layout.tsx)

// Add to <head> via Next.js Metadata or link tags:

<link rel="preconnect" href="https://fonts.googleapis.com" />

<link href="https://fonts.googleapis.com/css2?family=Calistoga&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />

// In tailwind.config.ts:

fontFamily: {

display: \["Calistoga", "Georgia", "serif"\],

sans: \["Inter", "system-ui", "sans-serif"\],

mono: \["JetBrains Mono", "monospace"\],

}

## 8.2 CSS custom properties (globals.css)

:root {

\--accent: #0052FF;

\--accent-secondary: #4D7CFF;

\--background: #FAFAFA;

\--foreground: #0F172A;

\--muted: #F1F5F9;

\--muted-foreground: #64748B;

\--card: #FFFFFF;

\--border: #E2E8F0;

\--shadow-accent: 0 4px 14px rgba(0,82,255,0.25);

\--shadow-accent-lg: 0 8px 24px rgba(0,82,255,0.35);

}