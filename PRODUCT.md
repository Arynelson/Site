# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS, no build step, deployed on GitHub Pages at `arynelson.github.io/Site`. Confirmed by the user (2026-12-05). Tailwind CDN and Font Awesome CDN are being replaced by hand-written CSS and inline SVG.

## Users

Recruiters and hiring managers in Europe evaluating Ary for AI operations / AI automation / AI-first builder roles. They arrive from a CV link or LinkedIn, scan for role fit in under a minute, then open one or two cases to judge depth. Secondary: technical interviewers checking repos and live demos.

## Product Purpose

Personal portfolio of Ary Hauffe Neto. It must make one claim credible fast: Ary turns operational friction into shipped products and production automations, end to end (discovery, scoping, build, deploy, iterate). Success = the visitor downloads the CV or makes contact.

## Positioning

AI-first builder with an engineering background outside software (environmental engineering, 2012–2022) who switched to software in 2023 and has since built a startup's whole platform (Ummix Ads) and co-founded an AI product (IdeorAI). The differentiator is ownership of the whole loop: interviewing the people with the problem, documenting it, and shipping the system, not just the code.

## Operating Context

- Visitors usually read in English. CV PDFs exist in EN, PT, IT under `assets/CV/`.
- Contact: aryhauffe@gmail.com, +39 331 315-1621, github.com/Arynelson, linkedin.com/in/ary-hauffe-neto-bb6a0a23.
- Based in Chivasso, Italy. EU citizen (Italian & Brazilian), open to relocation and remote.
- Languages: Portuguese (native), English (fluent), Italian (advanced/B2), Spanish (intermediate).

## Capabilities and Constraints

Confirmed work to feature (user-selected 2026-12-05):
1. **Ummix Ads platform** (AI Automation Engineer, Dec 2025 – present). Built the startup's platform: NestJS + TypeORM + PostgreSQL API, Next.js/React 19 public campaign builder and admin panel; Bitrix24 + n8n workflows for lead qualification, onboarding, post-sales and external comms.
2. **Ummix post-sales reports**: report generator consolidating three sources (Ummix API, Audiency, manual proof-of-play), cut prep from ~6 h to ~20 min. Static frontend on Vercel + backend on Render.
3. **Ummix AI**: campaign assistant (conversation → Radio/TV campaign plan) and content generator (three ad-copy alternatives sized to spot duration). LLM + session memory + platform APIs + human approval; code-orchestrated, not autonomous. JWT handoff with single-use token. Prototype for AKCIT Camp 2026 hackathon (24 Oct 2026). No measured gains: do not claim any.
4. **IdeorAI** (co-founder, Jul 2025 – Oct 2026): turns ideas into structured plans with LLMs; beta MVP in 90 days, feature-rich release in six months. Live at ideorai.com.
5. **Lead Generation & Qualification** (public repo `lead-qualification-system`): lead generation with n8n + Google Maps, then qualification with n8n + LLM (no Apollo; corrected by the user 2026-12-05) → tiered routing to Slack/CRM, PostgreSQL audit trail. The repo README still describes the older Apollo version.
6. **MIB History PWA** (public, live at mib-history.vercel.app): React 19 + TS, Today-in-history and nearby-places via geolocation, PT/EN/IT, offline.

Earlier: Full Stack Developer at Pipoca Ágil (Jun 2024 – Jul 2025, React/.NET/SQL Server); freelance dev (2023); environmental engineer (2012–2022). Education: B.Eng. Sanitary & Environmental Engineering (UFSC), 4 semesters Computer Science (UFSC).

The RAG chat widget is removed for now (backend offline); may return later.

## Evidence on Hand

- Metrics: 6 h → 20 min report prep; 90-day beta MVP. No other metrics exist; do not invent conversion, revenue, or user counts.
- Screenshots in `assets/images/` (ideorai.jpg, mib-history.jpg) and the portrait ary-portrait.jpg (cropped from the old homepic.png to remove an AI-tool watermark). Older screenshots were removed on 2026-12-05 and remain in git history. No screenshots of the Ummix platform in the repo yet; private client work is shown by description, architecture, and (if provided later) screenshots, never source links.
- No testimonials. Do not fabricate any.

## Product Principles

1. Proof over adjectives: every claim is attached to a shipped thing, a number, or a link.
2. Show the whole loop (problem → system → result), since ownership is the differentiator.
3. Honest scope: state what was a prototype, what is in production, what was not measured.
4. A recruiter must get role, location/eligibility, and contact within the first viewport.

## Accessibility & Inclusion

WCAG 2.1 AA. Respect `prefers-reduced-motion`. Fully keyboard navigable.
