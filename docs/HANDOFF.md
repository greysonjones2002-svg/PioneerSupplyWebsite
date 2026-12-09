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

## Added by Greyson 05:07 ET (required for Thursday)
- **Announcements banner** at the very top of every page, in the layout template, driven by a CMS "Announcements" collection (text, link, start/end date, active toggle) so the family can post sales, holiday closures and Saturday hours without touching design. Dismissible, remembers dismissal per visitor.
- **Blog / News**: CMS "Posts" collection with list page (/news) and detail template; seed it with real posts from Instagram history (sales, new arrivals, Best of Haywood wins, Good Friday closure, Small Business Saturday). Article + BreadcrumbList JSON-LD.
- **SEO and AI visibility must be fully implemented, not planned**: per page title/description, canonical, OG images; JSON-LD on every template (Store/ClothingStore/ShoeStore entity with sameAs, Product line pages as Service/OfferCatalog, FAQPage, Article, BreadcrumbList, Organization); answer first blocks on every product line page; llms.txt live; robots allowing GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot, Google-Extended; internal linking between yard lines, brands and guides; Google Business Profile, Bing Places, Apple Business Connect checklist; tracked AI prompt set from the Blueprint with a baseline check.
- Greyson's bar: "a grizzled web designer really overdelivered." Mature, editorial, nothing generic.

## Skills: load per phase, all of them for that phase
Greyson wants every relevant skill used. Load them by phase so each is actually applied:
- Design and motion: impeccable (craft, critique, polish, animate, typeset, layout, overdrive), high-end-visual-design, design-taste-frontend, emil-design-eng, gpt-taste, redesign-existing-projects, animatedwebs (hero, component, site, style), ui-ux-pro-max, ui-design-review (review, polish), website-design (design-system, landing-page, review-page), frontend-design.
- SEO, AEO, GEO: rampstack-seo (seo-aeo-geo, seo-technical, seo-onpage, programmatic-seo, content-strategy), searchfit-seo (schema-markup, ai-visibility, internal-linking, technical-seo), seo-audit, optise-helix-aeo-toolkit (bluf-writer, prompt-pack-builder, aeo-tracker), sanity seo-aeo-best-practices, krastor-seo, small-business seo-ai-visibility and review-reputation.
- Content: krastor voice rules, megapowers humanizing-prose.
- Build: Framer project skills (cms, component, breakpoint, style, code-components, shaders), karpathy-guidelines.
- QA: impeccable audit, ui-design-review compare, verify-and-finish.

## Added by Greyson 05:08 ET: real assets everywhere, full coverage
- **Awards and accolades with real assets and credit lines**: use the actual Best of Haywood badge art (vault assets/awards: 2023 No. 1 badge PNG, 2026 magazine PDF page 40) and The Mountaineer 2025 winners list. Each award shows the official mark, year, category, rank and a credit line ("Best of Haywood, presented by The Mountaineer, 2026") linking to the source. Add the Stormwater Solutions 2017 article (Asheville Regional Airport runway silt fence) as press with citation. Award JSON-LD on the Organization.
- **Brand logo assets for every brand carried, yard and store**: Carhartt, Ariat, Local Boy, Simply Southern, Life is Good, Heybo, Lulumac, Ole Boy, Judy Blue, Risen, Vervet, Flying Monkey, Infiltrator (ADS), Lane, Bowie, plus every seed, fertilizer, feed and boot brand found on the old site, Instagram, TikTok and Google review photos. Official SVG first (brand site, dealer/press kit), consistent monochrome treatment, linked from a Brands collection to the product lines that carry them.
- **Inventory coverage, yard and store, nothing left out**: sweep the old site (Wayback), Instagram, TikTok, Google reviews, Tripadvisor and Yelp for every category, product and brand mentioned; build a CMS item for each product line and sub category with a real photo (their own first, licensed or dealer imagery second), answer first copy and brands carried. Flag anything not confirmed for Pam or Misty to verify rather than guessing.
- Standard: if a section could show a real asset, it must. No placeholder blocks, no typed stand ins for logos.

## Added by Greyson 05:10 ET: copy and positioning
- Goal: the best site in its vertical (feed, seed, farm supply, workwear and boutique) anywhere in WNC, not just Haywood County. Competitors to beat on every page: SESSCO, Asheville Buncombe Culvert, McNeely's, Bear Creek Supply, Mast General, Soul Sisters Depot, The Southern Loft, Charmed.
- Voice: Southern mountain roots, confident, plainspoken, a little dry humor, sounds like Jr at the counter and Pam on the floor. Short sentences. Local references (Brown Ave, Plott Creek, Haywood County, the Smokies, game day county clash). No cowboy costume clichés, no "y'all" in every line.
- Dominance through proof, never empty superlatives: 47 years, same family, Best of Haywood finishes by year and category, the Asheville airport runway silt fence, Friday special orders that land in days, in house embroidery, stock contractors can count on. Every claim on the site must be backed by something we can show or cite. No "best in the world" type lines.
- Every product line page answers the real question in the first two sentences (what, what it's for here in the mountains, whether it's in stock, how to get it), then proves it.
- Run all copy through humanizing-prose, and Krastor voice rules (no dashes). Have Pam or Misty read the About and store copy before launch.

## Added by Greyson 05:10 ET: socials
- Link socials in the footer, the Visit/contact page and the nav drawer, plus a live social feed strip (latest Instagram and TikTok posts) on home and /news. Done so far: Instagram (instagram.com/pioneersupply) and TikTok (tiktok.com/@pioneersupply) pills in the current footer.
- Facebook: the public page could not be found (profile 100055086835916 is private; page 57298611850 not found). Ask Pam or Misty for the correct Facebook page URL, then add it to the footer and to sameAs in schema/localbusiness.jsonld.
- Also add Google Business Profile link once claimed/verified.

## Socials decision (05:13 ET)
- Confirmed by Greyson: Facebook https://www.facebook.com/profile.php?id=100055086835916, Instagram https://www.instagram.com/pioneersupply/, TikTok https://www.tiktok.com/@pioneersupply. All three now in the Framer footer and in schema sameAs.
- Placement: a social wheel on the HOME page near the bottom (above Visit), not its own page. A social only page is thin content that ranks for nothing and gets no traffic. The /news page gets the same feed under the blog posts, so the family's posts double as fresh content.
- Wheel: one horizontal, draggable carousel per network with a tab switcher (Instagram, TikTok), latest 8 to 12 posts, video posts autoplay muted on hover, each card links to the original post. Use an official feed source (Behold for Instagram, TikTok embed/oEmbed) loaded lazily below the fold so it never slows the page. Facebook is a personal profile, so its posts cannot be pulled by any API: link it only.
- Recommend to the family: convert the Facebook personal profile to a Facebook Page (Meta requires Pages for businesses; Pages get reviews, hours, Meta Business Suite and can be embedded). Not blocking launch.

## Social feed auto update (05:16 ET, Greyson: list it for now)
- Instagram: Behold feed, family authorizes once (account is a business account). Free plan refreshes about daily; check current plan limits before choosing.
- TikTok: native embed is single video only. Pick a feed widget (Juicer, Curator or Elfsight) that works inside Framer; verify during build, do not promise until tested.
- Facebook: personal profile, cannot be fed by any API. Link only until converted to a Page.

## Repo and Framer wiring (current truth)
- NOT wired. Framer has no git based deploy for pages; the repo is a mirror and source of truth for code components, schema, content and docs. Code components are uploaded to Framer by hand (upload .txt, fetch inside exec, api.files.write).
- Option to evaluate in the build: a GitHub Action using the Framer Server API to sync components/ into the project on push to main (no auto publish; publishing stays a manual Greyson approval). Verify the API supports writing code files before promising it.

## GitHub to Framer sync (05:18 ET)
- Not a plan feature. Framer syncs code with GitHub through marketplace plugins: "GitHub Link" (two way sync of React/TypeScript code components) and "Code Sync". Install GitHub Link in project 28ylq5H0LOrFTyUobQip and point it at this repo's components/ folder so code components stay in lockstep. Pages, layout and CMS still live in Framer; keep mirroring their copy, schema and docs here.
- Paid plan still needed for the custom domain (site plan), not for git.
- Rule: every Framer change gets a matching commit here (components, schema, content, build log).
- Also use the "GitHub Sync" plugin: it maps markdown files in a GitHub repo to Framer CMS items. Put blog posts (content/news/*.md) and product line copy (content/lines/*.md) in this repo and sync them into the CMS, so content is versioned here and lands on the site. Greyson installs both plugins in the Framer editor (plugins are installed from the editor, not through the API).
