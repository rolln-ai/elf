"""Take the white paper edge off the concept's hand-trimmed cut-outs, and tighten the raw ones.
Usage: python3 scripts/trim-cast.py  (needs pillow, numpy, and scipy)"""
import numpy as np
from PIL import Image
from scipy import ndimage as nd

EDGED = 'gown coat lamp gazer book martini hammerL hammerR officer inn pianists trio house pirates hands dancers sign ball'.split()
RAW = {'dancers': 'docs/cutouts/stage-three-dancers-blue-light-all.webp', 'pianists': 'docs/cutouts/orchestra-pit-two-pianists-all.webp', 'pirates': 'docs/cutouts/cast-pirates-and-passengers-group-all.webp', 'sign': 'docs/cutouts/putting-up-the-sign-tall-all.webp', 'inn': 'docs/cutouts/stage-innkeepers-lamplight-all.webp', 'lamp': 'docs/cutouts/stage-leg-lamp-all.webp', 'book': 'docs/cutouts/stage-bw-woman-with-book-all.webp'}
PAPER = np.array([255, 253, 246])
for name in EDGED:
    raw = RAW.get(name)
    im = np.array(Image.open(raw or f'concepts/opus-3/cast/{name}.webp').convert('RGBA')).astype(np.float32)
    solid = im[..., 3] > 127
    padded = np.pad(solid, 2)
    depth = nd.distance_transform_edt(padded)[2:-2, 2:-2]
    paper = (np.abs(im[..., :3] - PAPER).max(-1) < 14) & solid
    # How wide is the edge? The depth where the outline stops being mostly paper.
    width = 0 if raw else next((d for d in range(1, 40) if paper[(depth > d) & (depth <= d + 1)].mean() < .45), 0)
    # Peel the edge, plus any paper still joined to it.
    peel = solid & (depth <= (0 if raw else width + 1))
    reach = solid & paper & (depth <= width * 2.6)
    labels, n = nd.label(peel | reach)
    touch = np.unique(labels[peel]); touch = touch[touch > 0]
    gone = np.isin(labels, touch)
    keep = solid & ~gone
    # Paper trapped between arms and legs is one flat color; a white shirt never is.
    flat = (np.abs(im[..., :3] - PAPER).max(-1) < 7) & solid & (raw is None) & (name not in ('gazer', 'martini', 'house'))
    if name == 'hands': flat[:int(flat.shape[0] * .45), int(flat.shape[1] * .35):int(flat.shape[1] * .75)] = False
    core = nd.binary_opening(flat, iterations=3)
    pockets, n = nd.label(core)
    if n:
        sizes = nd.sum(core, pockets, range(1, n + 1))
        core = np.isin(pockets, [i + 1 for i, z in enumerate(sizes) if z > 120])
        near = (np.abs(im[..., :3] - PAPER).max(-1) < 60)
        core = nd.binary_dilation(core, iterations=9, mask=near | core)
        keep &= ~nd.binary_dilation(core, iterations=2)
    if name == 'dancers':  # a wedge of stage light beside the first dancer's hair
        h, w = keep.shape; box = np.zeros_like(keep); box[:int(h * .2), int(w * .07):int(w * .12)] = True
        keep &= ~(box & (im[..., :3].min(-1) > 150))
    keep = nd.binary_opening(keep, iterations=2)
    lab, n = nd.label(keep)
    if n > 1:
        sizes = nd.sum(keep, lab, range(1, n + 1))
        keep = np.isin(lab, [i + 1 for i, s in enumerate(sizes) if s > sizes.max() * .02])
    alpha = nd.gaussian_filter(nd.binary_erosion(keep, iterations=1).astype(np.float32), 1.0)
    out = im.copy(); out[..., 3] = np.clip(alpha * 255, 0, 255)
    ys, xs = np.where(out[..., 3] > 8)
    out = out[ys.min():ys.max() + 1, xs.min():xs.max() + 1].astype(np.uint8)
    img = Image.fromarray(out)
    for tag, tall in (('', 1200), ('-s', 520)):  # full size, and one for phones and small places
        r = min(1, tall / img.height)
        img.resize((round(img.width * r), round(img.height * r)), Image.LANCZOS).save(f'public/cast/{name}{tag}.webp', quality=84, alpha_quality=90, method=6)
    print(name, 'edge', width, img.size)
