"""Rebuild the North Shore elevation image used by redesign/index.html (the DEM.png data URI).

Usage: python3 fetch_dem.py [output_dir]        (default: a folder in the system temp dir)
Downloads AWS Terrain Tiles (Terrarium encoding, zoom 12, https://registry.opendata.aws/terrain-tiles/),
resamples them onto a 384x240 equirectangular grid over the map area, clamps the sea floor to -10 m so the 0 m
contour is the coastline, and writes height8.png plus dem-datauri.txt (paste it into DEM.png). Needs numpy, Pillow.
"""
import base64, io, math, os, sys, tempfile, urllib.request
import numpy as np
from PIL import Image

W, E, S, N = -123.30, -122.86, 49.29, 49.47     # keep in sync with DEM in index.html
GW, GH, Z = 384, 240, 12
EMIN, EMAX = -10.0, 1800.0                       # keep in sync with DEM.emin / DEM.emax
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(tempfile.gettempdir(), 'north-shore-dem')
tiles = os.path.join(out, 'tiles')
os.makedirs(tiles, exist_ok=True)

n = 2 ** Z
tx = lambda lon: (lon + 180) / 360 * n
ty = lambda lat: (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * n
x0, x1, y0, y1 = int(tx(W)), int(tx(E)), int(ty(N)), int(ty(S))
mosaic = np.zeros(((y1 - y0 + 1) * 256, (x1 - x0 + 1) * 256), dtype=np.float32)
for y in range(y0, y1 + 1):
    for x in range(x0, x1 + 1):
        f = os.path.join(tiles, f'{Z}-{x}-{y}.png')
        if not os.path.exists(f):
            url = f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{x}/{y}.png'
            req = urllib.request.Request(url, headers={'User-Agent': 'topo-map-builder/1.0'})
            with urllib.request.urlopen(req, timeout=30) as r:
                open(f, 'wb').write(r.read())
        im = np.asarray(Image.open(f).convert('RGB'), dtype=np.float32)
        mosaic[(y - y0) * 256:(y - y0 + 1) * 256, (x - x0) * 256:(x - x0 + 1) * 256] = im[..., 0] * 256 + im[..., 1] + im[..., 2] / 256 - 32768

lons = W + (np.arange(GW) + .5) / GW * (E - W)
lats = N - (np.arange(GH) + .5) / GH * (N - S)
PX, PY = np.meshgrid((np.array([tx(v) for v in lons]) - x0) * 256 - .5, (np.array([ty(v) for v in lats]) - y0) * 256 - .5)
ix, iy = np.floor(PX).astype(int), np.floor(PY).astype(int)
fx, fy = PX - ix, PY - iy
g = lambda a, b: mosaic[np.clip(b, 0, mosaic.shape[0] - 1), np.clip(a, 0, mosaic.shape[1] - 1)]
grid = g(ix, iy) * (1 - fx) * (1 - fy) + g(ix + 1, iy) * fx * (1 - fy) + g(ix, iy + 1) * (1 - fx) * fy + g(ix + 1, iy + 1) * fx * fy
v8 = np.round((np.clip(grid, EMIN, EMAX) - EMIN) / (EMAX - EMIN) * 255).astype(np.uint8)
buf = io.BytesIO()
Image.fromarray(v8, 'L').save(buf, format='PNG', optimize=True)
open(os.path.join(out, 'height8.png'), 'wb').write(buf.getvalue())
open(os.path.join(out, 'dem-datauri.txt'), 'w').write('data:image/png;base64,' + base64.b64encode(buf.getvalue()).decode())
print(f'elevation {grid.min():.0f}..{grid.max():.0f} m; wrote {out}/height8.png and dem-datauri.txt ({len(buf.getvalue())} bytes)')
