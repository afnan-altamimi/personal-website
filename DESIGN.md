# Connected Intelligence — V1.0

Status: preliminary visual and introductory content baseline accepted on 2026-12-10. Owner explicitly authorized public launch of V1.0 on 2026-12-10.

## Identity
Futuristic luxury, digital intelligence, liquid chrome, and restrained mauve. Preserve the approved homepage composition, typography, geometry, motion and dark palette unless the owner requests a change. English default and Arabic RTL with equivalent content. Keep the identity technology-agnostic and 80% professional / 20% personal.

## Content
Focus on professional technology experience since 2021, enterprise software engineering, systems architecture, technical leadership, ongoing MSc Data Science at NTU, and applied AI interests. Keep public copy focused on the current technology career and current academic direction. Distinguish current practice, ongoing study, and future ambitions. Do not publish confidential employer information, unverified metrics, private contact details, or unfinished credentials as achievements.

## Roadmap (proposed)
1. Refine mobile, accessibility, performance and WebGL fallback; test both languages.
2. Review career content and prepare approved CV and professional contact channels.
3. Add selected public projects and case studies when authorized.
4. Add journal and technical articles when content is ready.
5. Extend SEO and automated validation for launch.

## Deployment
Domain: afnanaltamimi.com. GitHub Pages serves main. V1.0 launch authorized; publish approved index.html on main. Future content changes still require publication approval. Preserve CNAME and existing DNS configuration. Launch version removes prototype noindex and sets the canonical domain. Development branches in this public repository are publicly accessible; private career data belongs only in career-private.

## Maintenance
The accepted baseline is index.html, first developed in design/first-prototype. Preserve it in Git history and develop incrementally; do not replace the design with a generic portfolio. The inline HTML/CSS/JS architecture is a prototype decision, not a mandated production stack. Prior preview checks covered responsive sizes and language switching; WebGL was not fully verified.

## V1.2 — Chrome identity
The owner selected the intertwined AA monogram with an infinity-like metallic ribbon, silver and mauve reflections, on 2026-12-10. Preserve the original selected shape. Use a compact optimized raster version for the header, footer and browser icon; keep larger artwork separate for future hero experiments. The LinkedIn cover is a separate plain dark gradient without the mark. Added sticky navigation, active-section indication, scroll progress, pointer-responsive lighting and reduced-motion-aware effects. Retain existing professional content, bilingual support and domain configuration.

## V2.0 — Galaxy (approved 2026-12-12)
The owner approved the interactive galaxy experience as the official homepage and authorized its publication on 2026-12-12. Single-file Three.js 0.160 scene (loaded from jsDelivr): procedurally baked Andromeda-inspired backdrop and nebula, liquid-chrome extruded A at the centre, six planets for Software Engineering, Data Science, Applied AI, Systems Architecture, Enterprise Systems and Technical Leadership, cinematic camera flights, touch/pinch orbit controls, English and Arabic RTL, adaptive quality for mobile. Visuals and content must stay as approved unless the owner requests a change.
Backup of the previous live site (V1.2, commit f153811): `backups/site-v1.2-f153811.zip`, and the commit itself in main's history. To roll back, restore index.html from f153811.

## V3.0 — Professional Portfolio (approved and published 2026-12-13)
The owner approved the content and its publication on 2026-12-13. The galaxy stays the visual identity; the portfolio is the professional identity.
- Two experiences: Galaxy (default; six planets = Experience, Projects, Technical Expertise, Education, Technical Leadership, Contact; the chrome A = About) and Portfolio view (all content on one scrollable page). Same palette, type and chrome identity.
- Content is in `js/content.js` only, approved verbatim by the owner; Arabic translations cover all content. Do not add roles, projects, metrics or certifications that are not in that file.
- Content is visible immediately (pre-rendered); the 3D engine loads after the page is ready and never blocks reading. Without WebGL or JavaScript the full portfolio is shown.
- Planet looks: Experience = ocean world, Projects = ringed giant, Expertise = obsidian network world, Education = fractured ice, Leadership = rose desert with moon, Contact = cratered rock.
- Project illustrations are abstract and labelled as such; no screenshots, client data or company code.
- Backup of V2.0: `backups/site-v2.0-1132ba7.zip`.

## V3.1 — Performance (approved and published 2026-12-13)
No change to design, content or identity. Requested because the galaxy stuttered while loading and navigating.
- Procedural textures are pre-baked to WebP (`assets/tex/`, 768px set for phones and tablets) instead of being generated on the GPU at load.
- Adaptive quality tiers (ultra / high / balanced / low) chosen from the device, then from measured fps; the look stays the same, only resolution, bloom resolution, MSAA and particle density change.
- Rendering stops in portfolio view and in background tabs, runs at ~30 fps while reading a panel or dialog, and recovers from WebGL context loss by showing the portfolio and rebuilding the galaxy on demand.
- Intro shortened to 3.4 s and skippable; planets and labels can be selected during the intro and during flights; flights are 1.7-1.9 s and interruptible; the panel opens at 45% of the flight.
- Analytic picking (no per-triangle raycasts), one draw call for all orbit lines, shared planet shader, no per-frame layout reads.
- The engine starts 1.5 s after load, or immediately on the visitor's first interaction.
- Backup of V3.0: `backups/site-v3.0-8d805c5.zip`.

## V3.2 — Career & Portfolio Expansion (approved and published 2026-12-13)
Content update approved by the owner on 2026-12-13 from her private career brief (the brief itself is not published). No change to the galaxy, planets, chrome A, palette or V3.1 performance work.
- Projects: 13 project groups in five domains (Education Technology 3, HR Technology 4, Financial Systems 1, LegalTech & Corporate Governance 3, Enterprise Systems & Integration 2). Six are featured and shown first; "All projects" shows all 13. Each detail has overview, key contributions, purpose and impact, technical expertise and related projects. Project groups are editorial groupings of professional work, not separate commercial products.
- Employer names appear only on projects whose link is confirmed; others read "Professional work".
- Updated hero, About, experience bullets, eight skill groups plus academic focus, leadership stages, resume page (summary, six selected projects, compact skills) and metadata. The "4 business domains" highlight became "Cross-industry enterprise solutions".
- Older project links (#project-erp, -school, -attendance, -performance, -legal, -compliance, -telegram, -reporting) redirect to their new entries.
- Backup of V3.1: `backups/site-v3.1-820a5f6.zip`.
