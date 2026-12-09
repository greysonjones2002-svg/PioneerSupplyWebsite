# Handoff: Pioneer Supply website build (2026-12-09, 05:10 ET)

Read this first in the next session. Launch target: Thursday Dec 10, 2026, when the domain is bought. Greyson chose Option A: everything live Thursday.

## Where things are
- Framer project: 28ylq5H0LOrFTyUobQip (Greyson's Workspace, free plan; upgrade the site plan at domain purchase; transfer to a Pioneer owned workspace later).
- Repo: github.com/greysonjones2002-svg/PioneerSupplyWebsite (this repo). Code components live in components/ and are uploaded to Framer.
- Plan: Claude Doc 7388e4b8-1288-4f6a-b970-0352142dfb6d, tab "Site Blueprint (for approval)" is the spec. Follow its sitemap.
- Vault client folder: D:\AI Brain\10x Vault\Greyson's Vault\Ventures\Krastor\clients\Pioneer Supply\ (assets/ holds photos, brand logos, awards, social; assets/README.md lists rights status).

## Greyson's verdict on the current state (must fix)
"Looks like a ChatGPT generated poster." One home page only, no real pages, no brand logo assets, not enough motion, not clean UI/UX. He is embarrassed to show it. The bar is a $150k agency site that follows the Blueprint exactly.

## What exists in Framer
- Design tokens: Truck Black #141110, Raised #1E1A18, Plain White #F3F3F1, Pioneer Red #C0342B, Door Cream #EADFC8, Muted on Black #ABA49B, Muted on White #57514B.
- Text styles: Display 1/2 and Heading 3 in Big Shoulders 700 to 900; Lead/Body/Small/Label in Schibsted Grotesk.
- Layout template "Main Layout" (drmFm0__H) with floating island nav: real traced logo, 44px pill links The Yard, The Store, About, Visit, red Call button.
- Home page (augiA20Il, breakpoint WQLkyLRf1), desktop only: CulvertPushThrough code component hero (scroll: logo sign, porthole on Jr in culvert, push through to yard), Pick a door cards, yard index rows (#yard), store and uniforms with brand ticker (#store, #uniforms), Best of Haywood red ledger, About (#about), monster truck Visit (#visit), footer.
- Uploaded images (framerusercontent.com/images/...): jr iDKvVrgL9G3tBnimwcSrKP7uE.jpg (only 610x848, needs reshoot), yard 474Hn63BW57bAZIGa7ale1T5A.jpg, workwear pfmPwzuSkgIzRYgQ9Cr53a4xArk.jpg, boutique znuPG5etZ4E3oihZLqtlemnur0.jpg, truck 2vULwQMAWbxGieBKYwSkFTaVqs.jpg (Reddit photo, needs OK or reshoot), logo cream PNG Jm3hptULZEjJpeVL9Hw4WBc.png.
- Logo: vector traced from the original sign in assets/pioneer-logo-cream.svg and components/PioneerLogo.tsx. Full color reference is the truck door (red PIONEER, cream SUPPLY).

## Build approach for the next session (do this, not hand built pages)
1. CMS collections: Product Lines (yard + store), Brands (logo SVG, dealer line, which lines carry it), Guides, Awards, FAQs, Seed Mixes.
2. One designed detail template per collection (product line page, brand page, guide page) with answer first block, photo, brands carried, FAQs, related lines, CTA to call or visit. JSON-LD per template via Custom Code.
3. Hub pages: /yard, /store, /uniforms-embroidery, /contractors, /brands, /about, /visit, /guides, /seed-calculator.
4. Sitemap and URLs: copy exactly from the Blueprint tab.
5. Brand logos: vault assets/brands has carhartt, ariat, bowie, lane, local-boy, life-is-good, infiltrator (ADS). Missing Heybo, Lulumac, Simply Southern, Ole Boy, Judy Blue, Risen. Use official SVGs from brand sites or dealer kits; render monochrome cream on black and black on white for consistency.
6. Motion system (React Bits / Animated Webs level, built as code components): scroll text reveal, mask image reveal, brand marquee, magnetic CTA, cursor reactive cards, 3D hillside (R3F, under 1.5 MB, reduced motion fallback), SeedCalculator, OpenNowHours.
7. Breakpoints: tablet 810, phone 390 for template and every page. Nav needs a phone drawer component.
8. QA: screenshots every breakpoint, Lighthouse, schema validation, links, reduced motion.

## Rules
- No dashes in client copy. No pricing. Nothing marked VERIFY promised.
- Seed rates and planting windows cite NC State Extension and Jr reviews before publish (Thursday morning).
- Hours: Mon to Fri 8 to 5, Sat 10 to 2, closed Sunday. 970 Brown Ave, Waynesville NC 28786. (828) 452-1197.
- Do not publish Framer without Greyson's explicit OK. Motion only shows in Framer Preview, not editor screenshots.

## Gotchas found
- GitHub MCP cannot create repos or push (403). Use add_repo with push access and git CLI.
- Framer exec: start programs with `const { tree } = api;` (semicolon) or a leading [ breaks ASI. api.store does not persist across sessions.
- Text with a textStylePreset rejects inline font overrides; set textStylePreset: null first.
- Hash links need the target section's elementId + scrollTargetEnabled created first.
- Pass large code files to Framer by uploading as .txt with create_upload_url, then fetch() inside exec.
- ui-ux-pro-max search script is broken in this skill copy (scripts is a file).
