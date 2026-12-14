---
version: 1
slug: "src-app-page-tsx"
primary_target: "src/app/page.tsx"
related_targets: ["src/app/page.module.css","src/content/profile.ts","src/content/projects.ts","src/lib/markdown.ts","src/components/layout/PortfolioLayout.tsx","src/components/layout/PortfolioProviders.tsx","src/app/portfolio.scss","src/app/layout.tsx","tests/e2e/minimal-homepage.spec.ts","tests/e2e/markdown.spec.ts"]
---

Scope: Public homepage and shared public shell only. The /desktop route remains a separate noindex easter egg.
Mode: Persuade.
Audience: Hiring managers and solutions engineering leaders evaluating Steven's technical judgment, hands-on engineering, and communication.
Job: Introduce Steven plainly and route visitors to experience, independent projects, or contact.
Primary action: Resume (/resume). Secondary action: Contact (/contact); the closing section links directly to his real email.
Proof: Complete career history on /resume, two featured writeups leading to /projects, and real photography on /photos.
Content: “Hi, I’m Steven Barash.” followed by “I help customers see what’s possible and build it with them.” Describe the Descope role, region, and sign-in and access for people and AI agents in regular 16px text. Keep prior employers and Brooklyn secondary, above LinkedIn, GitHub, and X. Use the background section to show how Steven prototypes with customers, not to repeat his role.
Constraints: Do not restore the separate Descope lead or the three customer work-example rows. Keep private Identity Work, customer names, metrics, unpublished agent work, and private repository links out. Preserve `/desktop` as a separate visual world. No invented claims, blog, or newsletter.
Image selection: Keep the photography library on `/photos`. The shared profile photograph at 72px is the only homepage photographic asset; use responsive Next image optimization.
Direction: Refine the existing Once UI Magic Portfolio implementation. `.impeccable/mocks/quiet-studio.webp` is a discarded historical reference, not an approved reproduction target.
Memorable moment: Explain why Localizr checks its cache before a model call and why Hisense Canvas Art Uploader uses the TV’s native QR-code uploader. Use the same published summaries in HTML and Markdown.
Palette: Theme-aware Once UI gray neutrals and cyan brand tokens; dark by default with a persisted light-theme option. Light-theme supporting text uses the medium neutral foreground over the cyan atmosphere.
Form: Introduction, technical background, both featured projects and All projects, cycling, languages, View photos, and direct email. Keep Home, Resume, Projects, Photos, and Contact consistent between header and dock.
Inventory: Shared profile photograph at 72px. The full verified photography library remains on `/photos`.
Medium: Typography, navigation, actions, and the shared profile photograph. No work-example components.
