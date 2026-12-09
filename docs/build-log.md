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
