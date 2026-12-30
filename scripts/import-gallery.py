"""Import an authorized event ZIP into local, uncropped WebP assets.

Usage: python scripts/import-gallery.py path/to/authorized.zip
Requires Pillow (image processing only; no runtime website dependency).
Original ZIP stays outside public/. Set event details and publication in src/data/gallery.ts.
"""
from pathlib import Path
from io import BytesIO
import hashlib
import json
import re
import sys
import zipfile
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SLUG = "ugly-sweater-christmas-party-2026"
OUT = ROOT / "public" / "gallery" / SLUG
OUT.mkdir(parents=True, exist_ok=True)
photos, seen = [], set()
excluded = set(json.loads((ROOT / "src/data/gallery-excluded.json").read_text()))
captions = {'0006': 'AWAARA eagle on the stage screen above the Christmas party crowd under purple spotlights', '0039': 'Guest wearing sunglasses on the Christmas party dance floor', '0072': 'Guest in red celebrating among the Christmas party crowd', '0082': 'DJ in a green Christmas sweater performing at the mixing desk', '0111': 'Performer in a Santa hat dancing beneath the club ceiling lights', '0153': 'Guests smiling beside the DJ booth during the Christmas party', '0180': 'Friends posing together at the AWAARA Christmas party', '0354': 'DJ in a Christmas sweater performing beside a guest dressed as Santa'}
featured = {"0006", "0039", "0072", "0082", "0111", "0153", "0180", "0354"}

with zipfile.ZipFile(sys.argv[1]) as archive:
    for name in sorted(archive.namelist()):
        if Path(name).suffix.lower() not in {".jpg", ".jpeg", ".png", ".webp"} or "__MACOSX" in name:
            continue
        # Photographs excluded by the owner from the published album.
        if Path(name).stem[-4:] in excluded:
            continue
        source = Image.open(BytesIO(archive.read(name)))
        image = ImageOps.exif_transpose(source).convert("RGB")
        digest = hashlib.sha256(image.tobytes()).hexdigest()
        if digest in seen:
            continue
        seen.add(digest)
        match = re.search(r"(\d{4})$", Path(name).stem)
        photo_id = match.group(1) if match else Path(name).stem
        if not photo_id.isalnum():
            photo_id = f"photo-{len(photos) + 1:03}"
        base = f"/gallery/{SLUG}/{photo_id}"
        variants = []
        for size in (480, 960, 1600, 2560):
            variant = image.copy()
            variant.thumbnail((size, size), Image.Resampling.LANCZOS)
            variant.save(OUT / f"{photo_id}-{size}.webp", "WEBP", quality=84 if size < 2560 else 90, method=6)
            variants.append((size, variant.width, variant.height))
        photos.append({
            "id": photo_id, "width": image.width, "height": image.height,
            "fullWidth": variants[-1][1], "fullHeight": variants[-1][2],
            "alt": f"AWAARA Ugly Sweater Christmas Party at LVL THREE, Calgary — photograph {photo_id}",
            "src": f"{base}-960.webp",
            "srcSet": ", ".join(f"{base}-{size}.webp {width}w" for size, width, _ in variants[:-1]),
            "full": f"{base}-2560.webp", "featured": photo_id in featured,
        })

(ROOT / "src/data/gallery-photos.json").write_text(json.dumps(photos, indent=2) + "\n", encoding="utf-8")
print(f"Imported {len(photos)} unique photographs; {sum(p['featured'] for p in photos)} featured.")
