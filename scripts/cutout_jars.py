"""Cut the Delhi Wally jar photos out of their white backgrounds.

Usage: python3 scripts/cutout_jars.py <out_dir>
Writes <spice>-<size>.png (RGBA, cropped to the jar) for every pack image.
Only the white area connected to the image border is removed, so white
parts of the label inside the jar are kept intact.
"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageChops

SRC = Path(__file__).resolve().parent.parent / 'public' / 'images'
PACKS = {
    'red-chilli': {'50g': 'Red Chilli -50.png', '100g': 'Red-Chill-100g.png', '200g': 'Red-Chilli 200g.png'},
    'turmeric': {'50g': 'Turmaric-50g.png', '100g': 'Turmaric-100g.png', '200g': 'Turmaric-200g.png'},
    'dhaniya': {'50g': 'Dhaniya Powder 50g.png', '100g': 'Dhaniya Powder 100g.png', '200g': 'Dhaniya Powder 200g.png'},
    'jeera': {'50g': 'Jeera-50g.png', '100g': 'Jeera-100g.png', '200g': 'Jeera-200g.png'},
    'garam-masala': {'50g': 'Garam Masala-50.png', '100g': 'Garam Masala-100g.png', '200g': 'Garam Masala-200g.png'},
}
SENTINEL = (255, 0, 254)
THRESH = 36  # summed RGB difference from the seed pixel


def solid_rows(fg: Image.Image, reach: int = 700) -> Image.Image:
    """Make each row of the jar solid between its left and right edge.

    Jars are convex row by row, so anything between the edges is jar. Where a
    white label runs to the jar's edge the background fill leaks inward; there
    the edge is taken from the jar rows directly above and below (a concavity
    bounded on both sides is filled, the lid's genuine step is not).
    """
    w, h = fg.size
    left, right = [None] * h, [None] * h
    for y in range(h):
        box = fg.crop((0, y, w, y + 1)).getbbox()
        if box:
            left[y], right[y] = box[0], box[2]
    # Only deep notches are leaks; shallow steps (glass slightly narrower than
    # the lid or label) are the jar's real outline and must stay transparent.
    tol = w * 0.08

    def fixed(edges, better, worse):
        out = list(edges)
        for y in range(h):
            if edges[y] is None:
                continue
            above = [e for e in edges[max(0, y - reach):y] if e is not None]
            below = [e for e in edges[y + 1:y + 1 + reach] if e is not None]
            if above and below:
                bound = worse(better(above), better(below))
                if abs(edges[y] - bound) > tol:
                    out[y] = better([edges[y], bound])
        return out

    left = fixed(left, min, max)
    right = fixed(right, max, min)
    mask = Image.new('L', (w, h), 0)
    draw = ImageDraw.Draw(mask)
    for y in range(h):
        if left[y] is not None:
            draw.line([(left[y], y), (right[y] - 1, y)], fill=255)
    return mask


def cutout(path: Path) -> Image.Image:
    im = Image.open(path).convert('RGB')
    w, h = im.size
    work = im.copy()
    seeds = [(x, y) for x in range(0, w, max(1, w // 24)) for y in (0, h - 1)] + \
            [(x, y) for y in range(0, h, max(1, h // 24)) for x in (0, w - 1)]
    for seed in seeds:
        px = work.getpixel(seed)
        if px != SENTINEL and min(px) > 225:
            ImageDraw.floodfill(work, seed, SENTINEL, thresh=THRESH)
    # background mask: exactly the sentinel colour
    r, g, b = work.split()
    is_bg = ImageChops.multiply(
        ImageChops.multiply(r.point(lambda v: 255 if v == SENTINEL[0] else 0),
                            g.point(lambda v: 255 if v == SENTINEL[1] else 0)),
        b.point(lambda v: 255 if v == SENTINEL[2] else 0))
    alpha = solid_rows(ImageChops.invert(is_bg))
    alpha = alpha.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    alpha = fade_base_glare(im, alpha)
    out = im.convert('RGBA')
    out.putalpha(alpha)
    return out.crop(alpha.point(lambda v: 255 if v > 8 else 0).getbbox())


def fade_base_glare(im: Image.Image, alpha: Image.Image, band: float = 0.07) -> Image.Image:
    """Fade the pale, colourless rim at the jar's base (clear plastic + leftover
    studio shadow) so it doesn't read as a white plate on a wooden table.
    Only the bottom `band` of the jar is touched, never the label."""
    box = alpha.getbbox()
    if not box:
        return alpha
    top = int(box[3] - (box[3] - box[1]) * band)
    region = (box[0], top, box[2], box[3])
    rgb = im.crop(region)
    hsv = rgb.convert('HSV')
    _, sat, val = hsv.split()
    # whiteness: bright (val 190→240) and unsaturated (sat < 40)
    bright = val.point(lambda v: max(0, min(255, (v - 190) * 255 // 50)))
    grey = sat.point(lambda v: 255 if v < 25 else max(0, 255 - (v - 25) * 255 // 30))
    white = ImageChops.multiply(bright, grey).filter(ImageFilter.GaussianBlur(1.2))
    keep = ImageChops.invert(white)
    out = alpha.copy()
    out.paste(ImageChops.multiply(alpha.crop(region), keep), region[:2])

    # Cut off the original studio shadow below the glass base: find the last
    # row that is mostly spice (saturated), keep a thin glass rim below it and
    # fade out over that rim.
    width = box[2] - box[0]
    sat_mask = sat.point(lambda v: 255 if v > 70 else 0)
    content_bottom = None
    for y in range(sat_mask.height - 1, -1, -1):
        row = sat_mask.crop((0, y, sat_mask.width, y + 1))
        if sum(row.getdata()) / 255 > width * 0.6:
            content_bottom = top + y
            break
    if content_bottom is not None:
        rim = max(4, int((box[3] - box[1]) * 0.012))
        fade = Image.new('L', alpha.size, 255)
        draw = ImageDraw.Draw(fade)
        for i in range(rim):
            draw.line([(0, content_bottom + i), (alpha.width, content_bottom + i)],
                      fill=int(255 * (1 - (i + 1) / rim)))
        draw.rectangle([0, content_bottom + rim, alpha.width, alpha.height], fill=0)
        out = ImageChops.multiply(out, fade)
    return out


if __name__ == '__main__':
    out_dir = Path(sys.argv[1])
    out_dir.mkdir(parents=True, exist_ok=True)
    for spice, sizes in PACKS.items():
        for size, name in sizes.items():
            jar = cutout(SRC / name)
            jar.save(out_dir / f'{spice}-{size}.png')
            print(f'{spice}-{size}: {jar.size[0]}x{jar.size[1]}')
