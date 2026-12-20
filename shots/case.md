# Saltwater Coffee — case text (Concept)

> **Concept project · fictional business.** Saltwater Coffee does not exist; the site is a demo by fovae.dev
> showing what a one-page site for a small café looks like. No real clients, traffic or results to report.

- **slug:** saltwater-coffee
- **kind:** Café landing page (concept)
- **year:** 2026 · **status:** Concept
- **tags:** Astro, TypeScript, CSS, schema.org, GitHub Pages
- **summary:** A one-page site for a fictional seaside café in Strandhill, Co. Sligo: the full menu as real text, opening hours that know what day it is, directions and one-tap calling on a phone.
- **shots:** `saltwater-coffee-shots.json`. Desktop: `d-hero`, `d-menu`, `d-visit`, `d-reviews`. Phone: `m-hero`, `m-menu`, `m-hours`, `m-visit`. The screenshots were taken with the clock set to a summer Saturday at 10:30, so the badge reads "Open now · until 18:00".

## Cover alts
- **desk (`d-hero`):** Saltwater Coffee on a laptop: the headline "Coffee with salt in the air", an Open now badge and a wave photo in an arch
- **phone (`m-hero`):** Saltwater Coffee on a phone: the headline, the Open now badge and the Call · Directions · Menu bar at the bottom

## Chapters

### The menu is a page, not a PDF
Most small cafés post their menu as a photo or a PDF that is hard to read on a phone and invisible to search.
Here every dish is plain text with its price in euro and a V, VG or GF mark. Section chips stay pinned while
you scroll, so you can jump from coffee to bakes with your thumb. The owner changes one data file to update a price.
- points: Text menu with € prices · V / VG / GF marks · Sticky section chips
- desk: `d-menu`: "The menu in two columns: Coffee and Breakfast & Brunch with prices and dietary marks"
- phone: `m-menu`: "The menu on a phone with the section chips above the Coffee list"

### Hours that know what day it is
The badge in the hero and the hours table are both worked out in Irish time (Europe/Dublin), whatever time
zone the visitor's phone is in. The badge says if the café is open now or when it opens next. Today's row is
highlighted, and on summer weekends the closing time moves to 18:00 by itself. The page still works without
JavaScript: it shows the regular hours.
- points: Open now / Closed badge · Today highlighted · Summer weekend hours
- desk: `d-visit`: "Opening hours with Saturday highlighted next to an illustrated map of Shore Road"
- phone: `m-hours`: "The hours table on a phone with Today on Saturday, 8:00–18:00"

### Find it, call it, from the beach car park
A drawn map replaces a heavy Google Maps embed. It loads at once and opens directions in Google Maps when tapped.
Parking and access notes sit below it. On a phone a bar at the bottom keeps Call, Directions and Menu one tap away.
The page uses no framework on the client, only a few lines of script. Photos are served as AVIF/WebP in several
sizes, and the page carries LocalBusiness (CafeOrCoffeeShop) markup. Because the business is fictional, it is set
to noindex.
- points: Static map → Google Maps · Call / Directions / Menu bar · Tiny JS, AVIF/WebP
- desk: `d-reviews`: "Three sample review cards on deep sea blue, marked as demo content"
- phone: `m-visit`: "The illustrated map, address and parking notes on a phone"
