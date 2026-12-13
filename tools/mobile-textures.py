"""Make the smaller texture set used on phones and tablets (assets/tex/m/) from the full bake.
Run after tools/bake-textures.mjs:  python3 tools/mobile-textures.py   (needs Pillow with WebP)."""
import os
from PIL import Image
SRC = os.path.join(os.path.dirname(__file__), '..', 'assets', 'tex')
DST = os.path.join(SRC, 'm')
SIZES = {'andromeda.webp': (1024, 1024), 'sky.webp': (1024, 512), 'nebula.webp': (256, 256)}
os.makedirs(DST, exist_ok=True)
for f in sorted(os.listdir(SRC)):
    if f.endswith('.webp'):
        im = Image.open(os.path.join(SRC, f)).convert('RGB')
        im.resize(SIZES.get(f, (768, 384)), Image.LANCZOS).save(os.path.join(DST, f), 'WEBP', quality=88, method=6)
print('done:', sum(os.path.getsize(os.path.join(DST, f)) for f in os.listdir(DST)) // 1024, 'KB')
