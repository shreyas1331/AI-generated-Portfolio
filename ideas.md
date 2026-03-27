# Marcus Chen Portfolio - Design Brainstorming

## Design Direction: Cyberpunk Minimalism

**Design Movement:** Cyberpunk Minimalism with Brutalist Web Design principles

**Core Principles:**
1. **Radical Simplicity with Edge** – Eliminate all decorative elements except those that serve the neon aesthetic; every pixel has purpose
2. **High Contrast Hierarchy** – Black backgrounds with neon green accents create visual tension and guide attention to critical content
3. **Monospace Typography** – Embrace terminal/code aesthetics to reinforce the developer identity
4. **Asymmetric Layouts** – Break away from centered grids; use offset positioning and diagonal alignments to create visual dynamism

**Color Philosophy:**
- **Black (#000000)** – The void; represents infinite potential and technical depth
- **Neon Green (#00FF00 or #39FF14)** – The signal; represents active code, live systems, and energy
- **Slate Gray (#64748B, #475569)** – The neutral; provides breathing room and reduces eye strain
- The palette evokes a hacker's terminal—minimal, functional, and hypnotic

**Layout Paradigm:**
- Hero section: Full-width black with neon green text, asymmetric positioning of name and tech stack icons
- Project grid: Staggered layout with alternating left/right alignment, not centered
- Skills matrix: Monospace table with neon green borders and hover effects
- Blog section: Minimal card list with left-aligned titles and neon green underlines
- Footer: Sticky contact form with neon green input focus states

**Signature Elements:**
1. **Neon Glow Effect** – Subtle text-shadow and box-shadow with green glow on interactive elements
2. **Monospace Code Blocks** – Terminal-style snippets embedded in project descriptions
3. **Animated Grid Lines** – Subtle background grid that appears on scroll, reinforcing the digital aesthetic

**Interaction Philosophy:**
- Hover states trigger neon glow intensification
- Click interactions provide tactile feedback with brief scale animations
- Smooth transitions between states (200-300ms) maintain the "always-on" feel
- Focus states use neon green outlines for accessibility without sacrificing style

**Animation:**
- Entrance animations: Fade-in with slight upward movement (300ms ease-out)
- Hover effects: Neon glow intensifies, text color brightens slightly
- Scroll animations: Staggered reveal of project cards with subtle parallax
- Loading states: Animated neon green underline that grows from left to right

**Typography System:**
- **Display Font:** JetBrains Mono Bold for headings (monospace, technical, commanding)
- **Body Font:** JetBrains Mono Regular for body text (maintains code aesthetic)
- **Hierarchy:** H1 (48px, neon green) → H2 (32px, slate gray) → Body (16px, slate gray)
- **Accent:** All interactive elements use neon green text or borders

---

## Design Rationale

This cyberpunk minimalist approach:
- **Differentiates Marcus as a developer** – The terminal aesthetic immediately signals technical expertise
- **Maintains readability** – High contrast and monospace fonts ensure clarity even with the bold color scheme
- **Scales elegantly** – The minimal palette and asymmetric layout work across all screen sizes
- **Feels premium** – Neon green on black is sophisticated when executed with restraint and intentional spacing

---

## Implementation Checklist

- [ ] Update `index.css` with custom CSS variables for neon green and slate gray
- [ ] Import JetBrains Mono from Google Fonts
- [ ] Build Hero section with asymmetric layout
- [ ] Create Project grid with staggered alignment
- [ ] Design Skills matrix with monospace styling
- [ ] Build Blog section with neon underlines
- [ ] Create Footer with contact form
- [ ] Add neon glow animations and hover effects
- [ ] Test responsiveness on mobile, tablet, desktop
