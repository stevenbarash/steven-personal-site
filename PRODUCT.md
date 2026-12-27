# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The primary visitors are hiring managers and solutions engineering leaders evaluating Steven Barash's hands-on engineering, technical judgment, communication, and ability to guide technical evaluations. Technical leaders, collaborators, and professional peers are secondary audiences. Visitors should quickly understand his range, inspect relevant experience, and find a direct way to contact him.

## Product Purpose

This is Steven Barash's public professional home. It brings together his work across complex technical systems, identity, agentic AI, independent software, photography, and contact information.

The site should answer three questions quickly:

1. What does Steven do?
2. What has he built?
3. How can someone contact him?

Success means visitors understand Steven's role from the first screen, can inspect his published work without friction, and leave with a specific impression of his judgment and personality rather than the memory of a generic portfolio template.

## Positioning

Steven helps customers decide whether a technical approach will work in their environment. He works alongside their engineers to build prototypes, test integrations, and debug problems. Identity is a specialty, not the subject of every page.

His user-confirmed strengths are identity architecture and auth strategy (CIAM, OAuth/OIDC, SAML, MFA, RBAC/FGA, federation, and migrations); technical deal strategy; demo engineering and storytelling; demo automation and repeatability; POC design and execution; rapid API/SDK/MCP/agent prototyping and integrations; SE/AE technical enablement; and complex auth/integration debugging.

He is a Senior Solutions Engineer with 6+ years of experience in identity, developer platforms, and technical GTM. Steven confirmed he joined Descope as its first Solutions Engineer and leads enterprise CIAM presales across the U.S. East Coast and Europe. His supplied biography also confirms presales and post-sales work at ID.me, including a multi-phase identity deployment for an unnamed large state agency that became the company's largest deal closed that fiscal year, and top-of-segment performance with multiple President's Club honors and a Solutions Engineer of the Year award at Okta. Keep the agency anonymous and do not infer revenue, a fiscal year, or a segment-specific ranking. Other general strengths must not become employer-specific accomplishments or customer outcomes without supporting evidence.

The homepage opens with the shared profile photograph, “Hi, I’m Steven Barash.” and “I help customers see what’s possible and build it with them.” Lead with Steven’s role at Descope and his work on sign-in and access for people and AI agents across the U.S. East Coast and Europe. Keep prior employers (ID.me and Okta) and Brooklyn secondary. Resume and Contact are the main actions.

The background section explains how Steven tests designs with customers across web, mobile, backend services, and SDKs. It covers his 6+ years working with startups, global enterprises, and government agencies, his interest in developer tools, customer demos, and automating parts of presales. Outside of work covers cycling from Amsterdam to Brussels, languages and Russian-language demos. Link to the Amsterdam cyclists and the full gallery. Close with direct email. The portrait is the homepage's only photograph.

Use Home, Resume, Projects, Photos, and Contact in public navigation at every size. The experience page leads with Steven’s start at Descope, then gives the complete resume with dates once per role, detailed protocols, all eight capabilities, education, and recognition. Keep project showcases and repository links off the resume. Contact leads with email and four social destinations. Photography retains the real library within the shared public shell.

Feature Localizr and Pult on the homepage. Explain why Steven built each one and link to the translation diagram, the simulated remote and the full project index. The Localizr writeup links to the live app. Keep its repository private. Hisense Canvas Art Uploader stays on the project index and links to its public agent-skill repository. It requires a person to start the upload on the TV.

## Operating Context

The public site is the primary experience. Visitors may arrive on the homepage or follow a direct link to a resume, project, photography, or contact page. Pages must remain easy to scan, link, and share across desktop and mobile.

The functional Windows 95 experience at `/desktop` is a noindex easter egg. It preserves the site's playful history and working desktop interactions without forcing visitors to learn an operating-system metaphor before reaching the public content.

## Capabilities and Constraints

The indexable route set is:

- `/`
- `/resume`
- `/projects`
- `/projects/localizr`
- `/projects/hisense-canvas-art-import`
- `/projects/pult`
- `/projects/uptick`
- `/projects/bike-cli`
- `/projects/personal-site`
- `/photos`
- `/contact`

`/desktop` has its own canonical URL and `noindex, follow`. Draft projects, query states, editorial IDs, publication controls, evidence-governance labels, and private Identity Work material must not appear in public routes or search indexes.

Claims about Steven's work and experience must remain supportable. Unsupported resume claims stay out until Steven confirms them. The Windows 95 version must remain functional while the primary public site evolves.

Steven has built personal agents, but they are not publicly documented yet. The site may state that experience without implying that a public case study, repository, customer endorsement, or measurable outcome exists.

## Brand Commitments

The site must feel distinctly Steven: technically credible, observant, personal, and willing to show taste. Clarity and restraint are useful, but the result must not feel anonymous, timid, sterile, underdesigned, or interchangeable with a minimal portfolio template.

Use plain, specific language. Describe the work; avoid slogans, vague claims, and sales copy.

The public experience does not need to imitate Windows 95. It should find its own character while preserving the desktop as an optional, fully realized expression of Steven's playful side. Photography and real project material are first-party assets, not decoration.

Keep the photography library on `/photos`, not the homepage. The homepage should focus on Steven's professional introduction and work, with the small shared profile photograph as a personal signature.

## Evidence on Hand

- Professional profile and positioning: `src/content/profile.ts`
- Published project records: `src/content/projects.ts`
- Resume history: `src/data/resume.ts`
- Photography library: `src/data/photos.ts`
- Dormant speaking record, not publicly surfaced: `src/content/speaking.ts`
- Public-evidence boundaries: `src/content/public-evidence.ts`
- Existing public routes and metadata: `src/app/`
- Functional desktop implementation: `src/app/desktop/` and `src/components/ui/win95/`

Agentic identity prototyping for customers and independently built personal agents are confirmed experience, but there is no public case study or repository for them yet.

Future work must not invent customers, testimonials, outcomes, audience figures, or professional claims that these sources do not support.

## Product Principles

1. Make Steven recognizable, not merely legible.
2. Lead with plain language and concrete work.
3. Give real projects, photographs, and experience more weight than decorative portfolio conventions.
4. Keep stable destinations easy to scan, link, share, and find.
5. Preserve privacy and factual accuracy as hard boundaries.

## Accessibility & Inclusion

Keyboard, touch, and mobile use must remain practical. Interactive controls need visible focus, usable touch targets, readable text, and layouts that do not clip or require precision gestures. Character must come from art direction and craft, not from making the interface harder to use.
