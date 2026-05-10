---
title: Complete Landing Page Implementation
status: in_progress
priority: urgent
type: feature
tags: [landing, design-system, components]
created_by: agent
created_at: 2026-05-10T14:01:07Z
position: 1
---

## Notes
Single-page responsive landing for Talenta Kids development center. Bento box + layered design. All sections hero → footer. Design system: Fredoka/Nunito, yellow/green/purple accents, 32px radius, arch motifs. Photos from uploads/ copied to public/interior/.

## Checklist
- [x] Create .softgen/project.md with design system
- [x] Convert brand hex to HSL via terminal
- [ ] Set up design system (globals.css: retheme shadcn + custom tokens, tailwind.config.ts: Fredoka/Nunito fonts)
- [ ] Copy 4 uploaded interior photos to public/interior/
- [ ] Create Header component: sticky glassmorphism, logo left, nav center, "Book Visit" CTA right with pulse animation
- [ ] Create Hero component: 2-column (60/40), H1 + subtitle left, 3-photo arch-mask collage right, staggered fade-in
- [ ] Create TrustStrip component: 4 equal columns, icon + label (Ages 3-12, Focus Training, Daily Activities, Talent Feedback)
- [ ] Create ProblemSolution component: 2 side-by-side cards, grey vs yellow backgrounds
- [ ] Create TalentGrid component: Bento 5×2 desktop/2-col mobile, 10 cards with icons (Focus, Memory, Logic, Motor, Creativity, Language, Social, Emotional, Physical, Music), hover lift effect
- [ ] Create Timeline component: vertical 4 steps with connecting line (Book → Assess → Program → Feedback)
- [ ] Create ContactForm component: 2-column form (Name, Age, Phone, Date) + Google Maps embed Prishtina
- [ ] Create Footer component: social links, address, copyright
- [ ] Create WhatsAppButton component: floating bottom-right, green sticky
- [ ] Update index.tsx: assemble all sections with generous spacing (80px desktop/48px mobile)

## Acceptance
- Preview shows complete landing page from header to footer
- "Book a Visit" CTA is the most visually dominant element (pulse animation visible)
- All interior photos display in hero collage with arch masks
- Hover effects work on talent grid cards and all buttons