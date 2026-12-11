# Build log

## 2026-12-09
- Greyson decided Option A: everything live Thursday Dec 10 (3D hillside, seed calculator, 4 guides included).
- Approved: pioneersupplync.com primary, Framer Pro, evolve the logo from the sign and truck door.
- Framer project created in Greyson's Workspace (free plan; upgrade the site plan when the domain is bought; transfer to a Pioneer owned workspace later).
- Home page desktop built: nav, opening with Jr culvert photo, two doors, yard lines, store and uniforms, Best of Haywood ledger, monster truck visit section, footer.

## Next
1. Tablet and phone breakpoints
2. Product line and store pages
3. CulvertPushThrough, SeedCalculator, HillsideScene code components
4. Guides
5. Schema and llms.txt live
6. QA

## 2026-12-09 (evening): QA and site-wide schema
- Phone QA: home and /yard/erosion-control phone breakpoints screenshotted; no horizontal overflow, nav drawer and footer render.
- Site-wide JSON-LD (Framer CustomCodeNode oOWruQzqA, all pages, headEnd): Store/ClothingStore/ShoeStore entity with @id https://pioneersupplync.com/#store, NAP, hours, sameAs, awards, plus WebSite entity. Page snippets (calculator, about, contact) reference the same @id. schema/localbusiness.jsonld @id corrected from #business to #store to match.
- Store hub: "Request a quote" button (SgVFuTAVV) added to the embroidery block, links to /uniforms-and-embroidery.
- Not done through the API (Framer settings only): robots.txt, llms.txt, custom domain, form email verification. Hiding the Brands section on lines with no linked brands needs an array length condition the API does not document; set it in the editor or link brands to every line.
- Site is NOT published. Publishing waits on Greyson.

## 2026-12-10: Framer stays (Greyson: Framer for this site now, and as the POC)
- Launch moved one week (extension granted). Build stays in Framer project 28ylq5H0LOrFTyUobQip; this repo mirrors it.
- Removed the store hub "Request a quote" button (Greyson: no quote push yet). Quote wording remaining on /uniforms-and-embroidery, /contact and /pro title is pending his call.
- Phone pass: 70 horizontal rows across all 19 phone breakpoints that squeezed text into narrow columns now stack vertically at full width (any row with a child min width of 200px or more, or a fixed width of 300px or more). Screenshot checked: home, /yard, /store, /brands, /pro, /visit, /our-story, /uniforms-and-embroidery, /tools/grass-seed-calculator.
- Social share images set: site default storefront-brown-ave; /yard and /pro yard-pipe-flatbed; /store store-carhartt-cubbies; /uniforms-and-embroidery store-boutique-floor; /our-story yard-jr-culvert.
- Forms: Pro Desk form and Embroidery form both send to pioneersupply@att.net, status unverified in Framer. Someone with that inbox must click Framer's verification email or submissions will not arrive.
- Still Framer-settings-only: robots.txt, llms.txt, custom domain and redirect, analytics toggle.

## 2026-12-10 (evening): conversion focus
Greyson: for now the site is purely a page that converts. Three actions only: call, walk in (directions), or message on Facebook.
- Added "Message us on Facebook" (https://www.facebook.com/profile.php?id=100055086835916, new tab) beside Call and Get directions in all 16 call-ahead bands.
- Home: the red call-ahead band (call, directions, Facebook) now sits directly under the hero.
- /pro and /uniforms-and-embroidery: forms hidden (not deleted); replaced by call, directions and Facebook buttons. Copy changed from send/email/quote to call, stop by or message.
- /contact: the uniform quote card is now a Facebook message card.
- Removed remaining "quote" wording (uniforms step 3, /pro search title now "Bulk Orders").
- Forms are no longer a lead path, so the unverified form email no longer blocks launch.

## 2026-12-10 (night): nav fix, brand colors, map
- Nav fix: the fixed Nav Wrap had pointer-events none, which the banner and nav island inherited, so no nav link, Call button, menu button or banner button could be clicked. Set pointer-events auto on the Announcement (GkSGYBgdt) and the nav instance (ENPdCWjsQ); the wrap itself stays none so it never blocks the page.
- Brand colors per Greyson: deep green, light brown, black. Token Pioneer Red renamed Pioneer Green #1F3D2C; Door Cream renamed Saddle Brown #C2A27A; Hairline on Black now rgba(194,162,122,0.16). 8 hardcoded red canvas layers moved onto the green token. Code components recolored (cream to brown; yard pill green; calculator call button brown with black text). The red "Closed" dot in the hours widget stays red on purpose.
- Map: new StoreMap code component (Google Maps embed, no API key) on /visit under the storefront photo, and as a map section at the bottom of home. Iframes do not render in Framer screenshots, so check it in preview.

## 2026-12-10 (late): hero back to plain, Jr moves to About
Greyson did not like the culvert porthole hero with Jr; wanted the plain version back and Jr in the About section.
- CulvertPushThrough now has a "Culvert story" toggle, off by default. Off renders a static full-screen hero: yard photo, logo, kicker, headline, subline, Shop the yard and Shop the store pills, hours. Turn the toggle on in Framer to bring the scroll story back.
- Home About section: Jr culvert photo (OCG4mFSqR, 520px, 22px radius) and his caption (a_AV5Encg) under "Pam and Jr started with grass seed and a hydroseeder in 1979."

## 2026-12-11: no call-ahead or ready-when-you-arrive promise
Greyson: remove the "call in and it's ready" part.
- Band headline "Call ahead. It'll be ready when you pull in." is now "Come see us on Brown Ave." on all 13 pages that had it, including home. Buttons, address and hours unchanged.
- Hero buttons "Call ahead (828) 452-1197" now "Call (828) 452-1197" on /yard and the yard and store detail templates.
- /yard and /store closers, home Yard card copy, calculator closer, /visit "Call ahead" card: promise removed.
- /pro: headline "The yard, built for contractors."; "Order ahead" row hidden on all breakpoints; search title now "Bulk Orders, Accounts, Delivery".
- CMS: grass seed, pasture and food plot, septic, erosion control yard lines and three FAQs rewritten without call ahead, staged or ready promises. /yard meta description trimmed.

## 2026-12-11: socials auto update, real yard photos, SEO and accessibility pass
Greyson: implement the full blueprint in one pass; socials must update themselves; no rentals; Facebook link stays; Saturday 10 to 2.
- Social wheel: TikTok tab is now TikTok's official creator profile embed (@pioneersupply), which always shows the latest videos. The hand loaded cards stay underneath as the fallback if TikTok's script is blocked. Instagram updates itself the moment a Behold JSON feed URL is pasted into the component (Pioneer authorizes Behold once).
- Real photos from Pioneer's own old site (thepioneersupply.blog, their 2022 shoot) on every yard line: grass seed pallets, seed warehouse, straw blanket and tractor, hydroseeded slope, HDPE pipe, septic parts, lime and fertilizer racks, feed and supplies. Files in public/img/yard-*.jpg. No yard line reuses the storefront photo anymore.
- Titles all under 60 characters, descriptions under 155, home has its own metadata. /yard had four H1s; the three stat numbers are now H2. Alt text added to the three images missing it.
- Site schema sameAs now lists both Facebook pages.
- No rental mentions anywhere on the site, CMS or code (checked).

## 2026-12-11: no ADS; Lane metal and plastic pipe
Greyson: Pioneer no longer buys from ADS; pipe is Lane, metal and plastic.
- Infiltrator brand tile no longer shows the ADS logo (shows the Infiltrator wordmark). Open question: Infiltrator is an ADS company; confirm whether Pioneer still carries Infiltrator septic.
- Lane brand, culvert and drainage pipe line (summary, answer, list, SEO description), Lane FAQ, home yard list and the hillside scene now say Lane metal and plastic pipe instead of Lane HDPE.
