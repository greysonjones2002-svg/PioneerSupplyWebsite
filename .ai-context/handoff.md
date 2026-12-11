# Handoff: Pioneer Supply website (Dec 10, 2026)

## What this is
Pioneer Supply (970 Brown Ave, Waynesville NC) site in Framer project `28ylq5H0LOrFTyUobQip`, mirrored in github.com/greysonjones2002-svg/PioneerSupplyWebsite (latest commit 46ad42f). NOT published. Publishing needs Greyson's explicit OK.

## Decisions (and why)
- **Stay on Framer for now and use it as the POC.** Vercel and Next.js were proposed. Greyson chose Framer for this site and for today's work. The repo is the record: docs/build-log.md logs every Framer change.
- **The site's only job is conversion: call, walk in, or Facebook message.** Greyson said there should be no quote requests yet. The forms on /pro (Jbv0pDmgu) and /uniforms-and-embroidery (aXXv_3k1c) are hidden, not deleted, and quote wording was removed everywhere.
  - Every CTA band has Call, Get directions, and Message us on Facebook (https://www.facebook.com/profile.php?id=100055086835916).
  - A call band sits directly under the home hero.
- **Palette is deep green, light brown and black, per Greyson.**
  - Token BdxJZi8Cc is now Pioneer Green #1F3D2C (was red #C0342B).
  - Token oxRXuixBI is now Saddle Brown #C2A27A (was cream #EADFC8).
  - The hex values are Claude's picks, pending exact brand colors from Greyson.
  - The code components were recolored to match. The red "Closed" dot in the hours widget stays red on purpose.
- **Nav fix.** The fixed Nav Wrap (zRFlLDpih) had pointerEvents none, and its children inherited it, so nothing in the nav or banner could be clicked. Fixed by setting pointerEvents auto on the Announcement (GkSGYBgdt) and on the nav instance (ENPdCWjsQ). The wrap itself stays none so it never blocks the page.
- **Map.** A StoreMap code component (codeFile/AqKZr58, a Google Maps embed that needs no API key) is on /visit and in the home Map section (vESDGzuek).
- **Also done:**
  - Site-wide Store JSON-LD (CustomCodeNode oOWruQzqA, @id https://pioneersupplync.com/#store).
  - Social share images.
  - Squeezed horizontal rows on phone breakpoints now stack vertically.

## Rejected or failed
- Framer exec has no Function or eval, so helpers must be inlined in each program.
- Hiding the empty Brands section needs an array-length condition the API doesn't expose. It has to be done in the editor.
- Iframes (the map) don't render in Framer screenshots, so the map is unverified visually.
- A CTA row inserted into the home Visit section landed above the image and was removed. The call band under the hero covers that need.

## Open blockers and questions
- Greyson needs to:
  - Check the map and the Facebook link in preview.
  - Confirm exact brand hex values.
  - Give the OK to publish.
- In Framer settings, which only Greyson can do:
  - Connect pioneersupplync.com with a 301 redirect from pioneerseedandsupply.com.
  - Set robots.txt and llms.txt.
  - Turn on analytics.
- Open content items:
  - Jr to review the guides (drafts) and the seed calculator rates.
  - Confirm Saturday hours of 10 to 2.
  - Behold feed URL for the social wheel.
  - Date for the Best of Haywood 2026 post.
  - Official Heybo and Lulumac logos.
  - Photo reshoots for the grass seed, lime and feed lines.
