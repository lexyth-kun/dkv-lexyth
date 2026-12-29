"""Membuat aset 3D halaman About: lembah, sosok kecil, dan kepala dari titik.
Semuanya dihitung dari rumus, tanpa model atau foto orang. Butuh numpy dan pillow.
Jalankan: python scripts/bake.py [folder_pratinjau]
"""
import sys, os
import numpy as np
from PIL import Image, ImageFilter

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'scene')
PRE = sys.argv[1] if len(sys.argv) > 1 else None
ONLY = sys.argv[2].split(',') if len(sys.argv) > 2 else ['lembah', 'sosok', 'kepala']
rng = np.random.default_rng(20)
smooth = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))

# ---------------------------------------------------------------- lembah
SIZE = 72.0  # lebar dunia


def noise(x, y, seed):
    r = np.random.default_rng(seed)
    g = r.random((256, 2)) * 2 - 1
    g /= np.linalg.norm(g, axis=1, keepdims=True)
    perm = r.permutation(256)
    xi, yi = np.floor(x).astype(int), np.floor(y).astype(int)
    fx, fy = x - xi, y - yi
    u, v = fx ** 3 * (fx * (fx * 6 - 15) + 10), fy ** 3 * (fy * (fy * 6 - 15) + 10)

    def c(i, j):
        h = g[perm[(perm[(xi + i) & 255] + yi + j) & 255]]
        return h[..., 0] * (fx - i) + h[..., 1] * (fy - j)

    a = c(0, 0) + u * (c(1, 0) - c(0, 0))
    b = c(0, 1) + u * (c(1, 1) - c(0, 1))
    return (a + v * (b - a)) * 1.5


def fbm(x, y, seed, o=5):
    s, a = 0, 0.5
    for i in range(o):
        s = s + a * noise(x, y, seed + i)
        x, y, a = x * 2.03 + 11.3, y * 2.03 - 7.1, a * 0.5
    return s


def ridged(x, y, seed, o=8):
    s, a, w = 0, 0.5, 1.0
    for i in range(o):
        n = 1 - np.abs(noise(x, y, seed + i)) * 1.25
        n = np.clip(n, 0, 1) ** 2.2 * w
        w = np.clip(n * 1.8, 0, 1)
        s = s + a * n
        x, y, a = x * 2.07 + 3.7, y * 2.07 + 9.2, a * 0.52
    return s


def sample(h, x, y):
    n = h.shape[0]
    x, y = np.clip(x, 0, n - 1.001), np.clip(y, 0, n - 1.001)
    i, j = x.astype(int), y.astype(int)
    f, g = x - i, y - j
    return (h[j, i] * (1 - f) + h[j, i + 1] * f) * (1 - g) + (h[j + 1, i] * (1 - f) + h[j + 1, i + 1] * f) * g


def erode(h, drops=16000, rounds=9, steps=40):
    n = h.shape[0]
    for _ in range(rounds):
        x, y = rng.random(drops) * (n - 2), rng.random(drops) * (n - 2)
        dx = dy = np.zeros(drops)
        water, sed, spd = np.ones(drops), np.zeros(drops), np.ones(drops)
        for _ in range(steps):
            i, j = x.astype(int), y.astype(int)
            f, g = x - i, y - j
            a, b, c, d = h[j, i], h[j, i + 1], h[j + 1, i], h[j + 1, i + 1]
            gx, gy = (b - a) * (1 - g) + (d - c) * g, (c - a) * (1 - f) + (d - b) * f
            old = (a * (1 - f) + b * f) * (1 - g) + (c * (1 - f) + d * f) * g
            dx, dy = dx * 0.25 - gx * 0.75, dy * 0.25 - gy * 0.75
            l = np.hypot(dx, dy) + 1e-9
            dx, dy = dx / l, dy / l
            nx, ny = np.clip(x + dx, 0, n - 2.001), np.clip(y + dy, 0, n - 2.001)
            dh = sample(h, nx, ny) - old
            cap = np.maximum(-dh, 0.004) * spd * water * 5
            dep = np.where(dh > 0, np.minimum(dh, sed), np.where(sed > cap, (sed - cap) * 0.25, -np.minimum((cap - sed) * 0.28, np.maximum(-dh, 0))))
            sed = sed - dep
            tot = np.zeros(n * n)
            for ii, jj, w in ((i, j, (1 - f) * (1 - g)), (i + 1, j, f * (1 - g)), (i, j + 1, (1 - f) * g), (i + 1, j + 1, f * g)):
                tot += np.bincount(jj * n + ii, dep * w, n * n)
            h += np.clip(tot, -0.25, 0.25).reshape(n, n)
            spd = np.sqrt(np.maximum(spd * spd - dh * 4, 0.01))
            water = water * 0.97
            x, y = nx, ny
    return h


def blur(h, r):
    k = np.exp(-np.arange(-int(3 * r), int(3 * r) + 1) ** 2 / (2 * r * r))
    k /= k.sum()
    p = len(k) // 2
    for ax in (0, 1):
        a = np.pad(h, [(p, p) if i == ax else (0, 0) for i in (0, 1)], mode='edge')
        h = np.apply_along_axis(lambda v: np.convolve(v, k, 'valid'), ax, a)
    return h


def lembah():
    n = 768
    c = (np.arange(n) + 0.5) / n * SIZE - SIZE / 2
    x, z = np.meshgrid(c, c)  # z positif menghadap kamera
    wx = x + 2.6 * fbm(x * 0.13, z * 0.13, 40, 4)
    wz = z + 2.6 * fbm(x * 0.13 + 31, z * 0.13, 50, 4)
    r = np.hypot(wx * 0.92, wz * 0.8)
    ang = np.arctan2(-wz, wx)  # 0 kanan, 90 belakang, 180 kiri
    arah = lambda a, w: np.exp(-(((ang - a + np.pi) % (2 * np.pi) - np.pi) / w) ** 2)
    kiri, kanan, blk = arah(2.75, 0.75), arah(0.35, 0.6), arah(1.55, 0.6)
    amp = 0.16 + 1.25 * kiri + 0.86 * kanan + 0.3 * blk
    m = smooth(6.0, 17, r) * amp
    far = smooth(15, 34, r)
    rd = ridged(wx * 0.062 + 4, wz * 0.062 + 9, 7, 6)
    h = m * (rd * 8.2 + 0.6) + far * amp * 3.0 * (0.4 + rd)
    h += (0.10 + 0.5 * smooth(5, 12, r)) * fbm(x * 0.4, z * 0.4, 80, 4)
    h += 0.05 * fbm(x * 2.2, z * 2.2, 90, 3)
    k = n / SIZE
    h = erode(h * k) / k
    core = smooth(7.0, 1.5, np.hypot(x, z))
    h = h * (1 - core) + (blur(h, 9) - 0) * core
    h -= sample(h, np.array([n / 2.0]), np.array([n / 2.0]))[0]
    # normal, bayangan dari sumber cahaya di tengah, celah gelap
    d = SIZE / n
    gx, gz = np.gradient(h, d, axis=1), np.gradient(h, d, axis=0)
    l = np.sqrt(gx ** 2 + gz ** 2 + 1)
    nx, nz = -gx / l, -gz / l
    vis = np.ones_like(h)
    L = np.array([0, 8.5, -0.5])
    for t in np.linspace(0.02, 0.9, 40):
        px, pz, py = x + (L[0] - x) * t, z + (L[2] - z) * t, h + (L[1] - h) * t
        hh = sample(h, (px + SIZE / 2) / d - 0.5, (pz + SIZE / 2) / d - 0.5)
        vis = np.minimum(vis, np.clip((py - hh) / (0.05 + t * 0.9) + 0.35, 0, 1))
    ao = np.clip(1 - 0.85 * (blur(h, 5) - h) - 0.28 * (blur(h, 16) - h), 0.12, 1.25) / 1.25
    v = vis * 0.75 + 0.25 * ao
    v = np.clip(v * ao * 1.15, 0, 1)
    img = np.dstack([nx * 0.5 + 0.5, nz * 0.5 + 0.5, v])
    Image.fromarray((np.clip(img, 0, 1) * 255).astype('uint8')).save(os.path.join(OUT, 'lembah.webp'), quality=84, method=6)
    g = 193
    s = np.linspace(0, n - 1, g)
    sx, sz = np.meshgrid(s, s)
    hs = sample(blur(h, 1.1), sx, sz)
    lo, hi = hs.min(), hs.max()
    q = ((hs - lo) / (hi - lo) * 65535).astype('<u2')
    # delta per baris supaya kompresi server lebih kecil
    open(os.path.join(OUT, 'lembah.bin'), 'wb').write(np.array([g, 0], '<u2').tobytes() + np.array([lo, hi, SIZE], '<f4').tobytes() + q.tobytes())
    print('lembah', lo, hi)
    if PRE:
        lam = np.clip(nx * -0.5 + (1 / l) * 0.5 + nz * -0.3, 0, 1) * v
        Image.fromarray((lam * 255).astype('uint8')).save(PRE + '/lembah.png')


# ---------------------------------------------------------------- bentuk dari SDF
def ell(p, c, r):
    q = (p - np.array(c)) / np.array(r)
    k0 = np.linalg.norm(q, axis=-1)
    k1 = np.linalg.norm(q / np.array(r), axis=-1) + 1e-9
    return k0 * (k0 - 1) / k1


def cap(p, a, b, r1, r2=None):
    a, b = np.array(a, float), np.array(b, float)
    t = np.clip(((p - a) @ (b - a)) / ((b - a) @ (b - a)), 0, 1)
    r = r1 if r2 is None else r1 + (r2 - r1) * t
    return np.linalg.norm(p - a - t[..., None] * (b - a), axis=-1) - r


def box(p, c, b, r):
    q = np.abs(p - np.array(c)) - np.array(b) + r
    return np.linalg.norm(np.maximum(q, 0), axis=-1) + np.minimum(q.max(-1), 0) - r


def U(a, b, k):
    h = np.clip(0.5 + 0.5 * (b - a) / k, 0, 1)
    return b + (a - b) * h - k * h * (1 - h)


def S(a, b, k):  # a dikurangi b
    return -U(-a, b, k)


def grad(f, p, e=0.004):
    g = np.stack([f(p + np.eye(3)[i] * e) - f(p - np.eye(3)[i] * e) for i in range(3)], -1)
    return g / (np.linalg.norm(g, axis=-1, keepdims=True) + 1e-9)


def orang(p):
    """Orang berdiri membelakangi kamera, bertudung, membawa tas. Tinggi 1,75."""
    d = 1e9
    for s in (-1, 1):
        d = np.minimum(d, U(cap(p, (s * .115, .86, 0), (s * .145, .45, .02), .098, .075), cap(p, (s * .145, .45, .02), (s * .155, .1, -.02), .078, .062), .03))
        d = U(d, box(p, (s * .16, .05, -.05), (.06, .055, .15), .04), .03)
    badan = U(cap(p, (0, .92, 0), (0, 1.26, 0), .165, .19), cap(p, (-.14, 1.37, 0), (.14, 1.37, 0), .085), .09)
    badan = U(badan, box(p, (0, .9, 0), (.185, .06, .13), .05), .05)
    d = U(d, badan, .05)
    for s in (-1, 1):
        d = U(d, cap(p, (s * .2, 1.36, 0), (s * .285, 1.1, .02), .075, .062), .03)
        d = U(d, cap(p, (s * .285, 1.1, .02), (s * .27, .84, -.05), .06, .046), .02)
    d = U(d, ell(p, (0, 1.6, .0), (.115, .14, .13)), .05)
    d = U(d, ell(p, (0, 1.46, .05), (.13, .07, .12)), .05)
    tas = U(box(p, (0, 1.17, .23), (.15, .21, .085), .05), box(p, (0, 1.08, .32), (.11, .09, .04), .03), .02)
    d = np.minimum(d, tas)
    d = np.minimum(d, cap(p, (0, 1.38, .24), (0, 1.42, .2), .018))
    return d


def surface_nets(f, lo, hi, n):
    ax = [np.linspace(lo[i], hi[i], n[i]) for i in range(3)]
    P = np.stack(np.meshgrid(*ax, indexing='ij'), -1)
    D = f(P)
    ins = D < 0
    c = np.zeros([k - 1 for k in n], int)
    acc = np.zeros(tuple(k - 1 for k in n) + (3,))
    w = np.zeros([k - 1 for k in n])
    corners = [(i, j, k) for i in (0, 1) for j in (0, 1) for k in (0, 1)]
    sl = lambda o: tuple(slice(o[a], n[a] - 1 + o[a]) for a in range(3))
    for a in corners:
        for b in corners:
            if sum(b) - sum(a) != 1 or any(b[i] < a[i] for i in range(3)):
                continue
            da, db = D[sl(a)], D[sl(b)]
            cr = (da < 0) != (db < 0)
            t = np.where(cr, da / (da - db + 1e-12), 0)[..., None]
            acc += np.where(cr[..., None], P[sl(a)] * (1 - t) + P[sl(b)] * t, 0)
            w += cr
    has = w > 0
    idx = -np.ones(has.shape, int)
    idx[has] = np.arange(has.sum())
    V = acc[has] / w[has][:, None]
    F = []
    for a in range(3):
        u, v = (a + 1) % 3, (a + 2) % 3
        s0 = [slice(1, k - 1) for k in n]
        s1 = list(s0)
        s0[a], s1[a] = slice(0, n[a] - 1), slice(1, n[a])
        A, B = ins[tuple(s0)], ins[tuple(s1)]
        w_ = np.argwhere(A != B)
        base = w_.copy()
        base[:, u] += 1
        base[:, v] += 1
        o = lambda du, dv: idx[tuple((base - np.eye(3, dtype=int)[u] * du - np.eye(3, dtype=int)[v] * dv).T)]
        q = np.stack([o(1, 1), o(0, 1), o(0, 0), o(1, 0)], 1)
        fl = ~A[tuple(w_.T)]
        q[fl] = q[fl][:, ::-1]
        F += [q[:, [0, 1, 2]], q[:, [0, 2, 3]]]
    return V, np.concatenate(F)


def sosok():
    V, F = surface_nets(orang, (-.4, -.04, -.28), (.4, 1.8, .42), (26, 60, 24))
    N = grad(orang, V)
    open(os.path.join(OUT, 'sosok.bin'), 'wb').write(
        np.array([len(V), len(F) * 3], '<u2').tobytes() + (V * 16000).astype('<i2').tobytes() + F.astype('<u2').tobytes() + (N * 127).astype('i1').tobytes())
    print('sosok', len(V), len(F))
    if PRE:
        preview(V, N, 'sosok', 220, (0, .88), dirs=[(1, 0, 0), (0, 0, 1)])


def kepala_sdf(p):
    """Kepala manekin umum, bukan wajah siapa pun."""
    d = ell(p, (0, .34, -.14), (.70, .74, .86))
    d = U(d, ell(p, (0, -.30, .16), (.57, .72, .59)), .26)
    d = U(d, ell(p, (0, -.80, .42), (.23, .17, .22)), .2)
    for s in (-1, 1):
        d = U(d, cap(p, (s * .50, -.34, -.12), (s * .14, -.80, .38), .12), .24)
        d = U(d, ell(p, (s * .33, -.14, .47), (.22, .17, .17)), .24)
    d = U(d, cap(p, (-.30, .30, .625), (.30, .30, .625), .085), .13)
    for s in (-1, 1):
        d = S(d, ell(p, (s * .27, .135, .80), (.17, .10, .13)), .1)
        d = U(d, ell(p, (s * .265, .125, .575), (.135, .1, .12)), .02)
        d = S(d, ell(p, (s * .265, .108, .705), (.12, .013, .05)), .02)
    d = U(d, cap(p, (0, .22, .685), (0, -.13, .885), .045, .07), .075)
    d = U(d, ell(p, (0, -.165, .875), (.085, .075, .09)), .05)
    for s in (-1, 1):
        d = U(d, ell(p, (s * .09, -.19, .80), (.06, .05, .08)), .04)
    d = S(d, cap(p, (0, -.28, .80), (0, -.36, .82), .02), .05)
    d = U(d, ell(p, (0, -.425, .70), (.19, .045, .1)), .05)
    d = U(d, ell(p, (0, -.525, .685), (.16, .055, .1)), .05)
    d = S(d, ell(p, (0, -.472, .80), (.2, .012, .07)), .025)
    d = S(d, ell(p, (0, -.635, .745), (.13, .035, .06)), .06)
    for s in (-1, 1):
        d = U(d, ell(p, (s * .70, .04, -.10), (.07, .2, .13)), .05)
        d = S(d, ell(p, (s * .76, .05, -.06), (.03, .11, .06)), .04)
    # rambut pendek yang sedikit lebih tebal dari kulit kepala
    ramb = ell(p, (0, .42, -.18), (.745, .74, .87))
    ramb = S(ramb, ell(p, (0, .0, .78), (.60, .62, .52)), .1)
    ramb = S(ramb, box(p, (0, -.72, 0), (2, .62, 2), .05), .1)
    d = U(d, ramb, .04)
    return d


def kepala():
    n = 15000
    i = np.arange(n) + .5
    y = 1 - 2 * i / n
    t = np.pi * (1 + 5 ** .5) * i
    dirs = np.stack([np.sqrt(1 - y * y) * np.cos(t), y, np.sqrt(1 - y * y) * np.sin(t)], -1)
    o = np.array([0, -.05, .05])
    f = kepala_sdf
    # cari permukaan terluar dari luar ke dalam
    a = np.full(n, 1.6)
    for _ in range(160):
        a -= np.clip(f(o + dirs * a[:, None]) * .55, -.02, .2)
    P = o + dirs * a[:, None]
    keep = np.abs(f(P)) < .02
    P = P[keep]
    N = grad(f, P)
    open(os.path.join(OUT, 'kepala.bin'), 'wb').write(np.array([len(P), 0], '<u2').tobytes() + (P * 12000).astype('<i2').tobytes() + (N * 127).astype('i1').tobytes())
    print('kepala', len(P))
    if PRE:
        preview(P, N, 'kepala', 190, (0, -.2), dirs=[(0, 0, 1), (.7, 0, .7), (1, 0, 0)])


def preview(P, N, name, sc, c, dirs):
    W = Image.new('L', (520 * len(dirs), 640))
    for k, d in enumerate(dirs):
        d = np.array(d, float)
        d /= np.linalg.norm(d)
        r = np.cross((0, 1, 0), d)
        vis = N @ d > 0
        L = np.array(r) * .7 + np.array((0, .5, 0)) + d * .4
        L /= np.linalg.norm(L)
        b = np.clip(N @ L, 0, 1) * .9 + .1
        a = np.zeros((640, 520))
        x, y = (P @ r - c[0]) * sc + 260, 320 - (P[:, 1] - c[1]) * sc
        for xx, yy, bb in zip(x[vis].astype(int), y[vis].astype(int), b[vis]):
            if 1 < xx < 518 and 1 < yy < 638:
                a[yy:yy + 2, xx:xx + 2] = np.maximum(a[yy:yy + 2, xx:xx + 2], bb)
        W.paste(Image.fromarray((a * 255).astype('uint8')), (520 * k, 0))
    W.save(f'{PRE}/{name}.png')


os.makedirs(OUT, exist_ok=True)
for k in ONLY:
    {'lembah': lembah, 'sosok': sosok, 'kepala': kepala}[k]()
