"""Line Red tonunu degistirir: soguk kirmizi (196,28,46) -> baski tonu (190,52,42).
Kaynak her zaman git'teki eski gorseldir (REF), yani tekrar calistirmak tonu ust uste bindirmez.
Cihazin kendi kirmizi parcalari bare.webp ile karsilastirilip korunur."""
import io, json, os, subprocess, sys
import numpy as np
from multiprocessing import Pool
from PIL import Image
REF = sys.argv[1]
OLD = np.array([196, 28, 46], np.float32); NEW = np.array([190, 52, 42], np.float32)
def flat(im):
    im = im.convert('RGBA'); bg = Image.new('RGBA', im.size, 'white'); bg.alpha_composite(im); return bg.convert('RGB')
def recolor(im, bare=None):
    al = im.getchannel('A') if im.mode in ('RGBA', 'LA') else None
    a = np.asarray(im.convert('RGB')).astype(np.float32)
    mn = np.minimum(a[..., 1], a[..., 2]); dr = a[..., 0] - mn
    s = np.clip(dr / (OLD[0] - OLD[1]), 0, 1.45)
    s *= np.clip(1.6 - np.abs((a[..., 2] - a[..., 1]) / np.maximum(dr, 1) - .10) * 4, 0, 1)
    s[s < .03] = 0
    if bare is not None and bare.size == im.size:
        b = np.asarray(flat(bare)).astype(np.float32); f = np.asarray(flat(im)).astype(np.float32)
        s[np.abs(f - b).sum(2) < 36] = 0
    o = Image.fromarray(np.clip(a + s[..., None] * (NEW - OLD), 0, 255).astype(np.uint8))
    if al is not None: o.putalpha(al)
    return o, float((s > .3).mean())
def one(d):
    p = 'img/%s/line-red.webp' % d
    im = Image.open(io.BytesIO(subprocess.run(['git', 'show', REF + ':' + p], capture_output=True, check=True).stdout)); im.load()
    bp = 'img/%s/bare.webp' % d
    o, c = recolor(im, Image.open(bp) if os.path.exists(bp) else None)
    o.save(p, 'WEBP', quality=88, method=5)
    t = 'img/%s/t/line-red.webp' % d
    if os.path.exists(t):
        sz = Image.open(t).size; o.resize(sz, Image.LANCZOS).save(t, 'WEBP', quality=82, method=6)
    a = np.asarray(flat(o)).astype(int); r = a[(a[..., 0] - a[..., 1] > 70)]
    return d, c, (np.median(r, 0).astype(int).tolist() if len(r) else None)
if __name__ == '__main__':
    ds = sorted(d for d in os.listdir('img') if os.path.exists('img/%s/line-red.webp' % d))
    with Pool(2) as p: res = p.map(one, ds, 8)
    s = 'img/site/desen/line-red.webp'
    recolor(Image.open(io.BytesIO(subprocess.run(['git', 'show', REF + ':' + s], capture_output=True, check=True).stdout)))[0].save(s, 'WEBP', quality=88, method=6)
    json.dump(res, open('/tmp/lr.json', 'w'))
    res.sort(key=lambda x: x[1]); print(len(res), 'en az kaplama:', res[:12])
    odd = [r for r in res if not r[2] or not (8 < r[2][1] - r[2][2] + 14 and r[2][1] - r[2][2] < 40)]; print('ton disi', len(odd), odd[:12])
