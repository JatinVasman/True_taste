"""Compose product scene images: real Delhi Wally jars on a background.

Usage: python3 scripts/compose_scenes.py [scene ...]

For each scene it uses assets/scene-backgrounds/<background file> when it
exists (AI-generated background, see docs/image-prompts.md); otherwise it draws
a studio backdrop in the brand's cream palette. The jars are the original pack
photos cut out with cutout_jars.py, so labels are never redrawn.

Output: public/images/scenes/<scene>.jpg
"""
import sys
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter

sys.path.insert(0, str(Path(__file__).resolve().parent))
from cutout_jars import PACKS, SRC, cutout  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
BG_DIR = ROOT / 'assets' / 'scene-backgrounds'
OUT_DIR = ROOT / 'public' / 'images' / 'scenes'

# Spice → glow tint (matches spiceColor in src/lib/products.ts, lightened)
TINT = {
    'red-chilli': (214, 96, 72),
    'turmeric': (232, 168, 52),
    'dhaniya': (150, 160, 70),
    'jeera': (170, 120, 80),
    'garam-masala': (160, 95, 50),
    'warm': (226, 170, 100),
}

# A slot: (spice, x centre 0–1, base y 0–1, jar height as a fraction of canvas height)
# Listed back-to-front; jars with a smaller base y are further back.
SCENES = {
    # ── Single spices (1:1) ──
    'red-chilli': dict(size=(1600, 1600), bg='bg-red-chilli.png', tint='red-chilli',
                       slots=[('red-chilli', 0.5, 0.80, 0.56)]),
    'turmeric': dict(size=(1600, 1600), bg='bg-turmeric.png', tint='turmeric',
                     slots=[('turmeric', 0.5, 0.80, 0.58)]),
    'dhaniya': dict(size=(1600, 1600), bg='bg-dhaniya.png', tint='dhaniya',
                    slots=[('dhaniya', 0.5, 0.80, 0.56)]),
    'jeera': dict(size=(1600, 1600), bg='bg-jeera.png', tint='jeera',
                  slots=[('jeera', 0.5, 0.80, 0.56)]),
    'garam-masala': dict(size=(1600, 1600), bg='bg-garam-masala.png', tint='garam-masala',
                         slots=[('garam-masala', 0.5, 0.80, 0.58)]),
    # ── Combos (1:1) ──
    'combo-daily-use': dict(size=(1600, 1600), bg='bg-combo-daily-use.png', tint='warm', slots=[
        ('dhaniya', 0.12, 0.74, 0.31), ('garam-masala', 0.88, 0.74, 0.32),
        ('jeera', 0.30, 0.79, 0.35), ('haldi', 0.70, 0.79, 0.37),
        ('red-chilli', 0.50, 0.84, 0.38),
    ]),
    'combo-jeera-haldi': dict(size=(1600, 1600), bg='bg-combo-jeera-haldi.png', tint='turmeric', slots=[
        ('jeera', 0.36, 0.75, 0.45), ('haldi', 0.65, 0.77, 0.49),
    ]),
    'combo-jeera-haldi-red-chili': dict(size=(1600, 1600), bg='bg-combo-jeera-haldi-red-chili.png', tint='red-chilli', slots=[
        ('jeera', 0.23, 0.77, 0.40), ('haldi', 0.77, 0.77, 0.43),
        ('red-chilli', 0.50, 0.83, 0.46),
    ]),
    'combo-jeera-haldi-red-chili-dhaniya': dict(size=(1600, 1600), bg='bg-combo-jeera-haldi-red-chili-dhaniya.png', tint='warm', slots=[
        ('jeera', 0.16, 0.76, 0.35), ('dhaniya', 0.84, 0.76, 0.35),
        ('haldi', 0.38, 0.82, 0.41), ('red-chilli', 0.62, 0.82, 0.40),
    ]),
    # ── Homepage ──
    'home-hero': dict(size=(2000, 1500), bg='bg-home-hero.png', tint='warm', slots=[
        ('dhaniya', 0.22, 0.79, 0.32), ('garam-masala', 0.80, 0.79, 0.34),
        ('jeera', 0.36, 0.83, 0.36), ('haldi', 0.65, 0.83, 0.38),
        ('red-chilli', 0.51, 0.87, 0.40),
    ]),
    # The text badge sits bottom-left, so the group leans right.
    'home-story': dict(size=(1440, 1800), bg='bg-home-story.png', tint='garam-masala', slots=[
        ('haldi', 0.37, 0.66, 0.30), ('garam-masala', 0.77, 0.67, 0.31),
        ('red-chilli', 0.57, 0.75, 0.36),
    ]),
    # ── Our Story page (reuse existing backgrounds) ──
    'our-story-hero': dict(size=(1440, 1800), bg='bg-combo-daily-use.png', tint='warm', slots=[
        ('jeera', 0.24, 0.70, 0.34), ('dhaniya', 0.77, 0.71, 0.35),
        ('garam-masala', 0.50, 0.82, 0.40),
    ]),
    'our-story-editorial': dict(size=(2000, 1500), bg='bg-garam-masala.png', tint='garam-masala', slots=[
        ('jeera', 0.40, 0.79, 0.50), ('garam-masala', 0.61, 0.82, 0.54),
    ]),
    # ── Social share preview (Open Graph, 1200×630) ──
    'og-image': dict(size=(1200, 630), bg='bg-combo-daily-use.png', tint='warm', slots=[
        ('dhaniya', 0.17, 0.80, 0.50), ('garam-masala', 0.83, 0.80, 0.52),
        ('jeera', 0.33, 0.86, 0.55), ('haldi', 0.67, 0.86, 0.58),
        ('red-chilli', 0.50, 0.92, 0.60),
    ]),
}
ALIASES = {'haldi': 'turmeric'}
SIZE = '100g'


def mix(a, b, t):
    return tuple(int(a[i] + (b[i] - a[i]) * t) for i in range(3))


def studio_backdrop(w, h, horizon, tint):
    """Cream wall + soft table plane + spice-coloured glow + vignette."""
    wall_top, wall_bottom = (247, 238, 222), (240, 226, 200)
    table_top, table_bottom = (226, 206, 172), (206, 182, 146)
    img = Image.new('RGB', (w, h))
    draw = ImageDraw.Draw(img)
    hy = int(h * horizon)
    for y in range(h):
        if y < hy:
            c = mix(wall_top, wall_bottom, y / max(1, hy))
        else:
            c = mix(table_top, table_bottom, (y - hy) / max(1, h - hy))
        draw.line([(0, y), (w, y)], fill=c)
    img = img.filter(ImageFilter.GaussianBlur(h * 0.012))  # soft horizon

    # glow behind the jars
    # radial_gradient is 0 at the centre and 128 at the edge midpoints; map so
    # it reaches 0 well inside the box (no hard edge), then soften further.
    glow = Image.radial_gradient('L').point(lambda v: max(0, 120 - v) * 1.15)
    glow = glow.resize((int(w * 1.1), int(h * 0.85))).filter(ImageFilter.GaussianBlur(w * 0.02))
    glow_layer = Image.new('RGB', glow.size, mix(TINT[tint], (255, 246, 230), 0.35))
    img.paste(glow_layer, ((w - glow.width) // 2, int(h * horizon - glow.height * 0.55)), glow)

    # vignette
    vig = Image.radial_gradient('L').resize((w, h)).point(lambda v: max(0, v - 90) * 0.55)
    img.paste(Image.new('RGB', (w, h), (120, 86, 52)), (0, 0), vig.filter(ImageFilter.GaussianBlur(w * 0.03)))

    noise = Image.effect_noise((w, h), 18).convert('RGB')
    return Image.blend(img, noise, 0.025)


def cover(bg, w, h):
    scale = max(w / bg.width, h / bg.height)
    bg = bg.resize((round(bg.width * scale), round(bg.height * scale)), Image.LANCZOS)
    x, y = (bg.width - w) // 2, (bg.height - h) // 2
    return bg.crop((x, y, x + w, y + h)).convert('RGB')


def shadow_layer(w, h, jar_w, cx, base, strength):
    layer = Image.new('L', (w, h), 0)
    d = ImageDraw.Draw(layer)
    # wide soft ambient shadow, falling slightly right/back (light from upper left)
    aw, ah = jar_w * 1.3, jar_w * 0.22
    d.ellipse([cx - aw / 2 + jar_w * 0.08, base - ah * 0.65, cx + aw / 2 + jar_w * 0.08, base + ah * 0.35],
              fill=min(255, int(90 * strength)))
    layer = layer.filter(ImageFilter.GaussianBlur(jar_w * 0.07))
    # tight contact shadow right under the base
    contact = Image.new('L', (w, h), 0)
    cw, ch = jar_w * 1.02, jar_w * 0.085
    cy = base - ch * 0.15
    ImageDraw.Draw(contact).ellipse([cx - cw / 2, cy - ch / 2, cx + cw / 2, cy + ch / 2],
                                    fill=min(255, int(170 * strength)))
    contact = contact.filter(ImageFilter.GaussianBlur(jar_w * 0.018))
    return layer, contact


def compose(name, spec, jar_cache):
    w, h = spec['size']
    bg_path = BG_DIR / spec['bg']
    studio = not bg_path.exists()
    slots = sorted(spec['slots'], key=lambda s: s[2])  # back to front
    if studio:
        horizon = min(s[2] for s in slots) - 0.13
        canvas = studio_backdrop(w, h, horizon, spec['tint'])
    else:
        canvas = cover(Image.open(bg_path), w, h)
    front = max(s[2] for s in slots)

    for spice, x, base_y, height in slots:
        spice = ALIASES.get(spice, spice)
        if spice not in jar_cache:
            jar_cache[spice] = cutout(SRC / PACKS[spice][SIZE])
        jar = jar_cache[spice]
        jh = int(h * height)
        jw = int(jar.width * jh / jar.height)
        jar = jar.resize((jw, jh), Image.LANCZOS)
        depth = (front - base_y) / 0.2  # 0 = front row, ~1 = back row
        if depth > 0:
            jar = ImageEnhance.Brightness(jar).enhance(1 - 0.06 * depth)
        cx, base = int(w * x), int(h * base_y)
        left, top = cx - jw // 2, base - jh

        # photo backgrounds (dark wood) need a deeper, stronger shadow
        strength = (1 - 0.25 * depth) * (1.0 if studio else 1.45)
        ambient, contact = shadow_layer(w, h, jw, cx, base, strength)
        dark = Image.new('RGB', (w, h), (58, 36, 20) if studio else (22, 12, 6))
        canvas.paste(dark, (0, 0), ambient)
        canvas.paste(dark, (0, 0), contact)

        if studio:  # faint reflection on the studio table
            refl = jar.transpose(Image.FLIP_TOP_BOTTOM)
            fade = Image.linear_gradient('L').resize((jw, jh)).point(lambda v: max(0, 255 - v * 4) * 0.16)
            refl.putalpha(ImageChops.multiply(refl.getchannel('A'), fade))
            canvas.paste(refl, (left, base - 2), refl)

        canvas.paste(jar, (left, top), jar)

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    out = OUT_DIR / f'{name}.jpg'
    canvas.save(out, quality=86, optimize=True, progressive=True)
    return out, 'studio backdrop' if studio else spec['bg']


if __name__ == '__main__':
    names = sys.argv[1:] or list(SCENES)
    cache = {}
    for n in names:
        path, source = compose(n, SCENES[n], cache)
        print(f'{path.relative_to(ROOT)}  ({source}, {path.stat().st_size // 1024} KB)')
