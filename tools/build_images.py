"""
Make web-ready images for the TOMR site.

Reads the full-size originals in  images/<folder>/  and writes WebP copies to
site/img/<folder>/  (max 2000 px wide). Gallery folders (field, military) also
get a small "-thumb" version for the photo grid. Originals are never changed.

Run it again any time you add or swap a photo:
    python tools/build_images.py
Needs Pillow:  python -m pip install pillow
"""
import json, os, re, sys
from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'images')
OUT = os.path.join(ROOT, 'site', 'img')
MAX_W = 2000
THUMB_W = 800
GALLERIES = {'field', 'military'}
EXTS = ('.jpg', '.jpeg', '.png', '.webp')


def clean(name):
    stem = os.path.splitext(name)[0].lower()
    return re.sub(r'[^a-z0-9]+', '-', stem).strip('-')


def save(im, path, width, quality=80):
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    im.save(path, 'WEBP', quality=quality, method=6)  # no EXIF/GPS is copied
    return im.size


sizes = {}
for folder in sorted(os.listdir(SRC)):
    src_dir = os.path.join(SRC, folder)
    if not os.path.isdir(src_dir):
        continue
    out_dir = os.path.join(OUT, folder)
    os.makedirs(out_dir, exist_ok=True)
    for name in sorted(os.listdir(src_dir)):
        if not name.lower().endswith(EXTS):
            continue
        src = os.path.join(src_dir, name)
        base = clean(name)
        dest = os.path.join(out_dir, base + '.webp')
        im = ImageOps.exif_transpose(Image.open(src))
        im = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') else 'RGB')
        width = 600 if folder == 'brand' else MAX_W
        if not os.path.exists(dest) or os.path.getmtime(dest) < os.path.getmtime(src):
            save(im, dest, width)
        w, h = Image.open(dest).size
        sizes[f'{folder}/{base}'] = [w, h]
        if folder in GALLERIES:
            thumb = os.path.join(out_dir, base + '-thumb.webp')
            if not os.path.exists(thumb) or os.path.getmtime(thumb) < os.path.getmtime(src):
                save(im, thumb, THUMB_W, quality=75)
        print(f'{folder}/{base}.webp  {w}x{h}')

# Social-share image (Facebook/iMessage previews): 1200x630 JPG
og = ImageOps.exif_transpose(Image.open(os.path.join(SRC, 'home', 'img_1548.jpg'))).convert('RGB')
ImageOps.fit(og, (1200, 630), Image.LANCZOS).save(os.path.join(OUT, 'og.jpg'), quality=82)

# Phone home-screen icon from the logo
logo = Image.open(os.path.join(SRC, 'brand', 'that-others-may-ride-camo-complete.png')).convert('RGBA')
bg = Image.new('RGBA', logo.size, (0, 0, 0, 255)); bg.alpha_composite(logo)
ImageOps.pad(bg.convert('RGB'), (180, 180), color=(0, 0, 0)).save(
    os.path.join(ROOT, 'site', 'apple-touch-icon.png'))

json.dump(sizes, open(os.path.join(ROOT, 'tools', 'image-sizes.json'), 'w'), indent=1)
print(len(sizes), 'images done')
