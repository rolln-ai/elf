"""Three pictures made from the raw cut-outs: the company line in the footer, the readers on Get involved,
and the outline of one reader for "You" on the home page.
Usage: python3 scripts/make-groups.py  (needs pillow, numpy, scipy, and scikit-image)"""
import numpy as np
from PIL import Image
from scipy import ndimage as nd
from skimage import measure

def clean(im):
    a = np.array(im.convert('RGBA')).astype(np.float32)
    keep = nd.binary_opening(a[..., 3] > 127, iterations=2)
    lab, n = nd.label(keep); size = nd.sum(keep, lab, range(1, n + 1)); keep = np.isin(lab, [i + 1 for i, z in enumerate(size) if z > 1500])
    a[..., 3] = np.clip(nd.gaussian_filter(nd.binary_erosion(keep, iterations=1).astype(np.float32), 1) * 255, 0, 255)
    return a, keep

def save(img, name):
    for tag, tall in (('', 1200), ('-s', 520)):
        r = min(1, tall / img.height)
        img.resize((round(img.width * r), round(img.height * r)), Image.LANCZOS).save(f'public/cast/{name}{tag}.webp', quality=84, alpha_quality=90, method=6)
    print(name, img.size)

# The company, in aprons. Someone half hidden behind the man on the right is trimmed away.
im = Image.open('docs/cutouts/stage-ensemble-aprons-line-all.webp').convert('RGBA')
a = np.array(im); h, w = a.shape[:2]
for y in range(int(h * .15), int(h * .93)):  # the photo ends at his elbow, so give the sleeve a round edge
    a[y, int(w * (.977 + (.021 * np.sin(np.pi * min(1, max(0, (y / h - .15) / .21))) if y < h * .36 else 0))):] = 0
a[int(h * .86):int(h * .945), int(w * .982):] = 0
a, _ = clean(Image.fromarray(a))
save(Image.fromarray(a.astype(np.uint8)), 'company')

# Four people with their scripts, brought up to one line.
a, keep = clean(Image.open('docs/cutouts/rehearsal-facing-red-seats-all.webp'))
lab, n = nd.label(nd.binary_dilation(keep, iterations=3)); who = []
for i, box in enumerate(nd.find_objects(lab), 1):
    if (lab[box] == i).sum() < 4000: continue
    p = a[box].copy(); p[..., 3] *= lab[box] == i; who.append((box[1].start, p.astype(np.uint8), (keep & (lab == i))[box]))
who.sort(key=lambda t: t[0]); tall = 420
line = [Image.fromarray(p).resize((round(p.shape[1] * tall * s / p.shape[0]), round(tall * s)), Image.LANCZOS) for (_, p, _), s in zip(who, (1, .97, .95, .98))]
gap = 26; out = Image.new('RGBA', (sum(i.width for i in line) + gap * (len(line) - 1), tall)); x = 0
for i in line: out.alpha_composite(i, (x, tall - i.height)); x += i.width + gap
save(out, 'readers')

# The first of them, as a plain shape.
m = np.pad(nd.zoom(nd.binary_fill_holes(who[0][2]).astype(float), 4, order=1), 24)
c = max(measure.find_contours(nd.gaussian_filter(m, 7), .5), key=len)[:, ::-1]
c = measure.approximate_polygon(c, 1.6)[:-1]
lo = c.min(0); c = c - lo; W, H = c.max(0)
pts = [tuple(p) for p in c]; d = f'M{(pts[-1][0]+pts[0][0])/2:.0f} {(pts[-1][1]+pts[0][1])/2:.0f}'
for i, p in enumerate(pts):  # curves through the midpoints, so there are no corners
    q = pts[(i + 1) % len(pts)]; d += f'Q{p[0]:.0f} {p[1]:.0f} {(p[0]+q[0])/2:.0f} {(p[1]+q[1])/2:.0f}'
open('src/components/you.svg.json', 'w').write('{"w":%d,"h":%d,"d":"%sZ"}\n' % (round(W), round(H), d))
print('you', round(W), round(H), len(pts))
