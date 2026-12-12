The demo's photos come from Unsplash and load directly from images.unsplash.com
(their URLs are in src/config/site.ts). This is how Unsplash asks sites to use
their images, and next.config.ts already allows that host.

Photographer credits show in the site footer and are listed in src/config/photos.ts.
Keep that credit line if you keep the photos.

To use your own photos instead (for a real client):
  1. Put the files in this folder, e.g. hero.webp (about 1600px wide, compressed).
  2. Replace the matching URL in src/config/site.ts with "/images/hero.webp".
  3. Remove that photographer from src/config/photos.ts.
