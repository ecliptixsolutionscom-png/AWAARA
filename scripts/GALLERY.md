# AWAARA gallery maintenance

This project has no admin dashboard, authentication, database or storage backend.
Albums use the existing reviewed source-file and public-asset workflow. No new
admin login or upload endpoint has been introduced.

## Current album

- Event: AWAARA Presents: Ugly Sweater Christmas Party
- December 25, 2026 · LVL THREE Bar & Lounge · Calgary, Canada
- Source: https://www.picdrop.com/chhavipahujaphotography/MwqFxMEPXx
- The owner confirmed this album's event identity in this conversation; original
  filenames also identify `20261225 Awaara sweater event CP`.
- Photographer: Chhavi Pahuja. Visible credits link to the supplied collection.
- All photos are locally hosted. Originals are retained in the authorized ZIP
  under `.local-verification/`, outside the public website and git history.
- No crops, face edits or watermark removal. Only EXIF orientation, resizing
  and WebP compression are applied.

## Edit or add an album

1. Obtain an authorized original ZIP and confirm its event details and credits.
2. For a future event, adapt `SLUG`, featured IDs and captions in
   `scripts/import-gallery.py` and write a separate photo manifest. Run the script
   with Python and Pillow: `python scripts/import-gallery.py path/to/export.zip`.
3. Register that manifest and event details in `src/data/gallery.ts`.
4. Set `coverId`, reorder the photo manifest, edit each photo's `alt`, and mark
   selected homepage photos with `featured: true`. Set `published: false` to
   unpublish an album; unpublished albums cannot be opened by direct URL.
5. Delete a photo by removing its manifest entry and associated WebP variants.
   `photos.length` determines the displayed count; do not enter manual counts.
6. Add only published album URLs to `public/sitemap.xml`; remove them on unpublish.
7. Build and review locally before pushing or publishing.

Variants preserve proportions: grid 480/960/1600px, archive up to 2560px on the
long edge. Homepage uses eight featured thumbnails; albums initially render 24
thumbnails and add 24 on Load More. Photos display directly in the grid; there is no click-to-open lightbox.
The owner requested retaining all distinct photos, including solos, except
0174 and 0177. `src/data/gallery-excluded.json` preserves these exclusions on import.
Excluded originals remain in the authorized ZIP for recovery.

Visitors can download individual 2560px WebP files or select photos across Load More batches for one ZIP. ZIP creation runs locally in the browser using dynamically imported fflate, with progress, cancellation, retry feedback and no upload service.
