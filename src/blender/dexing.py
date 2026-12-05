"""Build the 1990s Dexing East Road block (德行東路) and export assets/dexing-east-road.glb.

Run from the repository root:
  blender -b --python src/blender/dexing.py

The block sits west of the cinema on the same diorama table (Blender X -42 .. -19.67).
Blender is Z-up; the street faces -Y, which is the camera side in the ride (three z = -Y).
Materials named like the street file's (e.g. "Washed terrazzo") are placeholders: the runtime
swaps them for the street's own materials so both files batch into the same draw calls.
All shop names are made up.
"""
import json
import math
import os
import subprocess
import sys

import bpy
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__))
TEX = os.path.join(os.environ.get("TMPDIR", "/tmp"), "dexing")
OUT = "assets/dexing-east-road.glb"
subprocess.run(["python3", os.path.join(HERE, "dexing_textures.py"), TEX], check=True)
RECTS = json.load(open(os.path.join(TEX, "signs.json")))

bpy.ops.wm.read_factory_settings(use_empty=True)
ROOT = bpy.data.objects.new("Dexing East Road", None)
bpy.context.scene.collection.objects.link(ROOT)

X0, X1 = -42.0, -19.67       # table extent
FOOT = 0.22                   # footpath / arcade floor height
ARCADE = 2.82                 # underside of the first floor
STOREY = 1.95


# ---------- materials (placeholders for the street file's, swapped at runtime by name) ----------
sys.path.insert(0, HERE)
from kit import Geo, export, mat, shared_materials  # noqa: E402

M = shared_materials()
M["signs"] = mat("Lamp • Dexing signs", image="signs.png", emit=.35, rough=.5, tex_dir=TEX)
M["road"] = mat("Dexing road paint", image="road.png", alpha=True, rough=.8, tex_dir=TEX)
for t in ("ochre", "rose", "grey"):
    M["tile " + t] = mat(f"Dexing tile • {t}", image=f"tile_{t}.png", rough=.45, tex_dir=TEX)
# Street lamps stay dark by day; the ride switches them on at dusk.
M["Streetlamp glow"] = mat("Streetlamp glow", (1, .82, .55), rough=.4, emit=1.0)
G = Geo(M, RECTS)


def sign_front(name, x0, x1, z0, z1, y):
    """Sign facing the street (-Y)."""
    G.sign(name, (x0, y, z0), (x1, y, z0), (x1, y, z1), (x0, y, z1))


# ---------- table, road and footpath ----------
G.box("Dark enamel", X0, X1, -6.2, 6.2, -.68, -.04)
G.box("Asphalt aggregate", X0 + .08, X1, -6.12, 6.12, -.19, .03, skip=("+x",))
G.box("Washed terrazzo", X0 + .08, X1, -.02, 5.43, .02, FOOT, skip=("+x",))
# Red kerb: no stopping, as on most of Taipei's arterial roads.
G.box("Vermilion lacquer", X0 + .08, X1, -.035, -.015, .04, FOOT + .004)
G.box("Vermilion lacquer", X0 + .08, X1, -.035, .07, FOOT, FOOT + .006)
CROSS = (-22.9, -21.0)
x = -21.51
while x - .91 > X0 + .3:
    if not (CROSS[0] - .4 < x and x - .91 < CROSS[1] + .4):
        G.box("Aged ivory", x - .91, x, -4.3, -4.2, .03, .04)
    x -= 2
for i in range(7):  # zebra crossing
    yt = -.5 - i * .8
    G.box("Aged ivory", CROSS[0], CROSS[1], yt - .45, yt, .03, .036)
# 機車待轉 box: where scooters wait to turn left in two stages.
bx0, bx1, by0, by1 = -24.7, -23.15, -2.9, -1.15
for a in [(bx0, bx1, by0, by0 + .06), (bx0, bx1, by1 - .06, by1), (bx0, bx0 + .06, by0, by1), (bx1 - .06, bx1, by0, by1)]:
    G.box("Aged ivory", *a, .03, .036)
G.face(M["road"], [(bx0 + .15, by0 + .55, .037), (bx1 - .15, by0 + .55, .037), (bx1 - .15, by0 + 1.18, .037),
                   (bx0 + .15, by0 + 1.18, .037)], [(0, 0), (1, 0), (1, 1), (0, 1)])


# ---------- apartment blocks with 騎樓 arcades ----------
UNITS = [
    dict(x0=-41.9, x1=-37.6, up=3, tile="rose", shop="shop_breakfast", roof="shed",
         vsigns=[("v_dentist", "east", 3.7)]),
    dict(x0=-37.6, x1=-33.3, up=4, tile="ochre", shop="shop_video", roof="tanks",
         vsigns=[("v_comics", "west", 3.65), ("v_cram", "east", 5.1)]),
    dict(x0=-33.3, x1=-28.9, up=3, tile="grey", shop="shop_arcade", roof="shed",
         vsigns=[("v_arcade", "east", 3.65), ("v_karaoke", "east", 5.95)]),
    dict(x0=-28.9, x1=-24.5, up=2, tile="rose", shop="shop_tea", roof="tanks",
         vsigns=[("v_pharmacy", "west", 3.65)]),
    dict(x0=-24.5, x1=-20.1, up=3, tile="ochre", shop="shop_phone", roof="antenna",
         vsigns=[("v_rent", "east", 5.8)]),
]
SIGN_SIZE = {"shop_breakfast": 4.0, "shop_video": 3.8, "shop_arcade": 4.0, "shop_tea": 4.2, "shop_phone": 4.0,
             "v_cram": (.55, 2.6), "v_dentist": (.5, 2.2), "v_karaoke": (.5, 1.9), "v_rent": (.45, 1.7),
             "v_arcade": (.5, 2.0), "v_comics": (.5, 2.0), "v_pharmacy": (.5, 2.0)}
CAGE = ["Painted steel", "Postal green", "Aged ivory"]
CLOTH = ["Cotton canvas", "Vermilion lacquer", "Petrol blue enamel", "Milk bar yellow"]


def window(u, k, wx0, wx1, wz0, wz1, seed):
    """Aluminium window, 鐵窗 security cage, and the odd air conditioner, plants or laundry."""
    G.face("Smoke blue window", [(wx0, .1, wz0), (wx1, .1, wz0), (wx1, .1, wz1), (wx0, .1, wz1)])
    for a in [(wx0, wx1, wz0, wz0 + .04), (wx0, wx1, wz1 - .04, wz1), (wx0, wx0 + .04, wz0, wz1),
              (wx1 - .04, wx1, wz0, wz1), ((wx0 + wx1) / 2 - .02, (wx0 + wx1) / 2 + .02, wz0, wz1)]:
        G.box("Brushed aluminium", a[0], a[1], .06, .1, a[2], a[3])
    cage = CAGE[seed % 3]
    cx0, cx1, d = wx0 - .05, wx1 + .05, -.34
    G.box(cage, cx0, cx1, d, 0, wz0 - .08, wz0 - .04)
    G.box(cage, cx0, cx1, d, 0, wz1 + .02, wz1 + .06)
    n = int((cx1 - cx0) / .11)
    for i in range(n + 1):
        bx = cx0 + i * (cx1 - cx0) / n
        G.box(cage, bx - .01, bx + .01, d, d + .02, wz0 - .04, wz1 + .02)
    for bx in (cx0, cx1):
        for by in (d / 3, 2 * d / 3):
            G.box(cage, bx - .01, bx + .01, by - .01, by + .01, wz0 - .04, wz1 + .02)
    mid = (wz0 + wz1) / 2
    G.box(cage, cx0, cx1, d - .005, d + .025, mid - .012, mid + .012)
    if seed % 2 == 0:  # corrugated rain cover over the cage
        top = wz1 + .08
        G.cuboid("Oxide iron roof" if seed % 4 else "Petrol blue enamel",
                 [(cx1 + .06 if i & 1 else cx0 - .06, 0 if i & 2 else d - .1,
                   (top + .24 if i & 2 else top) + (.025 if i & 4 else 0)) for i in range(8)])
    if seed % 3 == 1:
        for i, px in enumerate((cx0 + .2, cx0 + .45, cx1 - .3)):
            G.box("Jade ceramic mosaic", px - .08, px + .08, d + .04, d + .2, wz0 - .04, wz0 + .14 + .05 * i)
    if seed % 5 == 2:  # laundry on a bamboo pole
        G.box("Oiled cypress", cx0, cx1, d / 2 - .01, d / 2 + .01, wz1 - .08, wz1 - .06)
        for i in range(4):
            lx = cx0 + .3 + i * .55
            G.box(CLOTH[(seed + i) % 4], lx, lx + .32, d / 2 - .005, d / 2 + .005, wz1 - .45 - .08 * (i % 2), wz1 - .07)
    if seed % 3 == 0 and k > 0:  # window-type air conditioner (not over the shop sign) on a bracket below the cage
        ax = (wx0 + wx1) / 2 + .25
        G.box("Aged ivory", ax, ax + .62, -.42, 0, wz0 - .58, wz0 - .16)
        for i in range(5):
            G.box("Dark enamel", ax + .05, ax + .57, -.425, -.42, wz0 - .52 + i * .07, wz0 - .49 + i * .07)
        G.rod("Painted steel", (ax + .05, 0, wz0 - .78), (ax + .05, -.4, wz0 - .58), .012)
        G.rod("Painted steel", (ax + .57, 0, wz0 - .78), (ax + .57, -.4, wz0 - .58), .012)


def vertical_sign(name, x, z0):
    w, h = SIGN_SIZE[name]
    y0, y1 = -.14, -.14 - w
    G.box("Painted steel", x - .05, x + .05, y1 - .03, y0 + .03, z0 - .03, z0 + h + .03)
    G.sign(name, (x + .052, y1, z0), (x + .052, y0, z0), (x + .052, y0, z0 + h), (x + .052, y1, z0 + h))
    G.sign(name, (x - .052, y0, z0), (x - .052, y1, z0), (x - .052, y1, z0 + h), (x - .052, y0, z0 + h))
    for z in (z0 + .2, z0 + h - .2):
        G.rod("Painted steel", (x, 0, z), (x, y0, z), .015)


def roof(u, top):
    x0, x1 = u["x0"], u["x1"]
    G.box("Washed terrazzo", x0, x1, .12, 5.2, top, top + .04)
    G.box("Washed terrazzo", x0, x1, -.05, .12, top, top + .42)
    for sx in (x0, x1 - .1):
        G.box("Washed terrazzo", sx, sx + .1, .12, 5.2, top, top + .32)
    kind = u["roof"]
    if kind == "shed":  # 頂樓加蓋: the rooftop sheet-metal extension
        sx0, sx1, h = x0 + .25, x1 - .8, 1.9
        G.box("Petrol blue enamel", sx0, sx1, 1.0, 4.9, top, top + h)
        n = int((sx1 - sx0) / .18)
        for i in range(n + 1):
            rx = sx0 + i * (sx1 - sx0) / n
            G.box("Petrol blue enamel", rx - .02, rx + .02, .97, 1.0, top, top + h)
        G.box("Smoke blue window", sx0 + .5, sx0 + 1.3, .96, .97, top + .9, top + 1.5)
        G.box("Aged ivory", sx1 - 1.0, sx1 - .3, .96, .97, top + .05, top + 1.75)
        G.cuboid("Oxide iron roof", [(sx1 + .12 if i & 1 else sx0 - .12, 5.05 if i & 2 else .8,
                                      top + (h + .35 if i & 2 else h + .05) + (.05 if i & 4 else 0)) for i in range(8)])
        tank(x1 - .45, 4.3, top)
    elif kind == "tanks":
        tank(x0 + 1.1, 3.4, top)
        tank(x0 + 2.3, 3.4, top)
    else:
        G.rod("Painted steel", (x0 + 1.0, 2.0, top), (x0 + 1.0, 2.0, top + 2.3), .03)
        G.rod("Brushed aluminium", (x0 + 1.0, 1.4, top + 2.1), (x0 + 1.0, 3.0, top + 2.1), .015)
        for i in range(6):
            ay = 1.5 + i * .28
            G.rod("Brushed aluminium", (x0 + .65 - i * .03, ay, top + 2.1), (x0 + 1.35 + i * .03, ay, top + 2.1), .008)
        tank(x0 + 2.6, 3.6, top)


def tank(x, y, z):
    """Stainless rooftop water tank (水塔) on a steel stand."""
    for dx, dy in ((-.32, -.32), (.32, -.32), (-.32, .32), (.32, .32)):
        G.rod("Painted steel", (x + dx, y + dy, z), (x + dx, y + dy, z + .7), .02)
    G.box("Painted steel", x - .38, x + .38, y - .38, y + .38, z + .68, z + .72)
    G.cylinder("Satin nickel", (x, y, z + 1.15), .42, .86, segs=16)
    G.cylinder("Satin nickel", (x, y, z + 1.6), .3, .06, segs=16)


for n, u in enumerate(UNITS):
    x0, x1, up, tile = u["x0"], u["x1"], u["up"], "tile " + u["tile"]
    top = ARCADE + up * STOREY
    cx, W = (x0 + x1) / 2, x1 - x0
    # Upper floors: a solid mass, then a facade skin with window openings in front of it.
    G.box(tile, x0, x1, .12, 5.2, ARCADE, top, skip=("-y",))
    for k in range(up):
        zf = ARCADE + k * STOREY
        wz0, wz1 = (zf + .85, zf + 1.65) if k == 0 else (zf + .55, zf + 1.55)
        ww = min(2.6, W - 1.5)
        wx0, wx1 = cx - ww / 2, cx + ww / 2
        G.box(tile, x0, x1, 0, .12, zf, wz0, skip=("+y",))
        G.box(tile, x0, x1, 0, .12, wz1, zf + STOREY, skip=("+y",))
        G.box(tile, x0, wx0, 0, .12, wz0, wz1, skip=("+y",))
        G.box(tile, wx1, x1, 0, .12, wz0, wz1, skip=("+y",))
        G.box("Washed terrazzo", x0, x1, -.06, .02, zf - .06, zf + .06)
        window(u, k, wx0, wx1, wz0, wz1, n * 3 + k)
    roof(u, top)
    # Shop sign along the arcade front.
    sw = SIGN_SIZE[u["shop"]]
    G.box("Painted steel", cx - sw / 2 - .05, cx + sw / 2 + .05, -.12, -.06, 2.84, 3.54)
    sign_front(u["shop"], cx - sw / 2, cx + sw / 2, 2.88, 3.5, -.122)
    for name, side, z0 in u["vsigns"]:
        vertical_sign(name, x1 - .3 if side == "east" else x0 + .3, z0)
    # Arcade: columns at the kerb side, lintel, ceiling, and the shop front set back under it.
    for colx in ([x0] + ([x1 - .32] if n == len(UNITS) - 1 else [])):
        G.box("Washed terrazzo", colx - .02, colx + .34, .03, .44, FOOT, FOOT + .9)
        G.box(tile, colx, colx + .32, .05, .42, FOOT + .9, ARCADE)
    G.box("Old ochre limewash", x0, x1, 0, .42, ARCADE - .22, ARCADE)
    G.box("Aged ivory", x0, x1, .42, 4.4, ARCADE - .03, ARCADE, skip=("+z",))
    ox0, ox1 = x0 + .6, x1 - .3
    G.box("Old ochre limewash", x0, ox0, 2.3, 2.4, FOOT, ARCADE - .03)
    G.box("Old ochre limewash", ox1, x1, 2.3, 2.4, FOOT, ARCADE - .03)
    G.box("Painted steel", ox0, ox1, 2.18, 2.4, ARCADE - .35, ARCADE - .03)  # rolled-up shutter box
    G.box("Aged ivory", x0, x1, 4.3, 4.4, FOOT, ARCADE)
    G.box("Aged ivory", x0, x0 + .08, 2.4, 4.3, FOOT, ARCADE)
    G.box("Aged ivory", x1 - .08, x1, 2.4, 4.3, FOOT, ARCADE)
    G.box("Lamp • tungsten", cx - .6, cx + .6, 3.2, 3.26, ARCADE - .1, ARCADE - .06)
    G.box("Lamp • tungsten", cx - .5, cx + .5, 1.3, 1.36, ARCADE - .1, ARCADE - .06)

# Painted family-planning slogan on the side wall exposed above the low tea-shop block.
G.box("Old ochre limewash", -28.92, -28.9, .25, 2.75, 7.05, 8.62)
G.sign("gable", (-28.898, .3, 7.12), (-28.898, 2.7, 7.12), (-28.898, 2.7, 8.56), (-28.898, .3, 8.56))


# ---------- shop contents ----------
# Breakfast counter out in the arcade with a griddle and a price board.
G.box("Satin nickel", -41.2, -39.4, .7, 1.2, FOOT, 1.1)
G.box("Dark enamel", -41.15, -40.1, .75, 1.15, 1.1, 1.13)
G.box("Smoke blue window", -41.2, -39.4, .68, .7, 1.1, 1.45)
G.box("Oiled cypress", -39.15, -38.65, .72, .76, 1.15, 1.9)
sign_front("menu", -39.15, -38.65, 1.18, 1.88, .718)
for lx in (-39.1, -38.7):
    G.rod("Painted steel", (lx, .74, FOOT), (lx, .74, 1.15), .015)
for tx in (-41.0, -39.6):
    G.box("Oiled cypress", tx, tx + .8, 1.55, 2.05, .9, .95)
    G.box("Painted steel", tx + .35, tx + .45, 1.75, 1.85, FOOT, .9)
# Video and comic rental: wall of tapes and an A-board in the arcade.
for r in range(5):
    for c in range(14):
        G.box(["Vermilion lacquer", "Petrol blue enamel", "Milk bar yellow", "Aged ivory", "Postal green"][(r * 3 + c) % 5],
              -36.85 + c * .22, -36.68 + c * .22, 4.05, 4.28, .5 + r * .4, .8 + r * .4)
G.box("Oiled cypress", -36.9, -33.75, 4.0, 4.3, FOOT, 2.4, skip=("-y",))
G.box("Oiled cypress", -36.0, -35.4, .95, 1.0, FOOT, 1.05)
sign_front("poster", -35.95, -35.45, .3, 1.0, .948)
# Arcade game shop: two cabinets glowing in the doorway.
for gx in (-32.3, -31.3):
    G.box("Dark enamel", gx, gx + .62, 2.62, 3.3, FOOT, 1.78)
    sign_front("arcade_screen", gx + .1, gx + .52, 1.06, 1.38, 2.618)
    G.box("Lamp • vermilion silk", gx, gx + .62, 2.58, 2.62, 1.58, 1.76)
    G.box("Painted steel", gx + .02, gx + .6, 2.42, 2.62, .96, 1.04)
# Betel-nut booth at the arcade edge, outlined in neon.
G.box("Aged ivory", -30.9, -29.7, .45, 1.35, FOOT, 1.0)
G.box("Smoke blue window", -30.88, -29.72, .47, 1.33, 1.0, 1.95)
G.box("Aged ivory", -30.95, -29.65, .4, 1.4, 1.95, 2.0)
G.box("Dark enamel", -30.9, -29.7, .42, .44, 2.0, 2.34)
sign_front("booth", -30.88, -29.72, 2.02, 2.32, .418)
for a in [(-30.92, -29.68, .995, 1.02), (-30.92, -29.68, 1.93, 1.955), (-30.92, -30.895, 1.0, 1.95), (-29.705, -29.68, 1.0, 1.95)]:
    G.box("Lamp • vermilion silk", a[0], a[1], .43, .455, a[2], a[3])
# Bubble tea counter.
G.box("Oiled cypress", -28.1, -25.3, 2.6, 3.0, FOOT, 1.02)
G.box("Aged ivory", -28.15, -25.25, 2.55, 3.05, 1.02, 1.06)
for i in range(6):
    G.cylinder("Aged ivory", (-27.8 + i * .4, 2.8, 1.16), .05, .2, segs=8)
# Mobile phone shop: glass counter with brick phones and pagers.
G.box("Smoke blue window", -23.6, -21.2, 2.6, 3.0, .4, 1.0)
G.box("Aged ivory", -23.65, -21.15, 2.55, 3.05, FOOT, .4)
G.box("Aged ivory", -23.65, -21.15, 2.55, 3.05, 1.0, 1.04)
for i in range(5):
    G.box("Dark enamel", -23.4 + i * .45, -23.3 + i * .45, 2.75, 2.8, 1.04, 1.3)
    G.rod("Dark enamel", (-23.33 + i * .45, 2.77, 1.3), (-23.33 + i * .45, 2.77, 1.45), .008)


# ---------- street furniture ----------
# Red (express) and green (ordinary) post boxes.
for px, col in ((-35.15, "Vermilion lacquer"), (-34.65, "Postal green")):
    G.box(col, px - .2, px + .2, .45, .85, FOOT + .1, 1.2)
    G.cylinder(col, (px, .65, 1.2), .2, .4, axis="X", segs=12)
    G.box("Dark enamel", px - .12, px + .12, .44, .45, 1.05, 1.09)
    G.box("Painted steel", px - .15, px + .15, .5, .8, FOOT, FOOT + .1)
# Green card phone.
G.rod("Painted steel", (-26.6, .55, FOOT), (-26.6, .55, 1.2), .05)
G.box("Postal green", -26.82, -26.38, .4, .72, 1.2, 1.95)
G.box("Aged ivory", -26.9, -26.3, .32, .78, 1.95, 2.02)
G.box("Dark enamel", -26.78, -26.7, .36, .4, 1.4, 1.8)
G.box("Brushed aluminium", -26.6, -26.42, .38, .4, 1.45, 1.75)

# Concrete utility poles with stickers, a pole transformer and sagging cables.
POLES = [-40.4, -31.1, -21.2]
for px in POLES:
    G.box("Washed terrazzo", px - .12, px + .12, .05, .29, FOOT, 6.2)
    G.box("Oiled cypress", px - .07, px + .07, -.4, .8, 5.95, 6.05)
    for iy in (-.3, .15, .6):
        G.box("Aged ivory", px - .05, px + .05, iy - .05, iy + .05, 6.05, 6.22)
for px in (-40.4, -21.2):
    sign_front("stickers", px - .16, px + .16, 1.0, 2.2, .045)
for dz in (4.5, 5.15):
    G.cylinder("Painted steel", (-31.1, -.12, dz), .2, .55, segs=12)
G.box("Painted steel", -31.3, -30.9, -.12, .05, 4.3, 5.5)
for a, b in zip(POLES, POLES[1:]):
    for iy in (-.3, .15, .6):
        pts = [Vector((a + (b - a) * t / 12, iy, 6.0 - .75 * math.sin(math.pi * t / 12))) for t in range(13)]
        for p, q in zip(pts, pts[1:]):
            G.rod("Dark enamel", p, q, .012)

# Street lights on the poles.
for px in POLES:
    G.rod("Painted steel", (px, .05, 5.0), (px, -1.2, 5.25), .025)
    G.box("Painted steel", px - .12, px + .12, -1.45, -1.05, 5.18, 5.3)
    G.box("Streetlamp glow", px - .11, px + .11, -1.43, -1.07, 5.06, 5.18)

G.flush("Dexing", ROOT)


# ---------- parked bikes (the runtime makes each one a physics prop) ----------
# Alternating 1990s underbone 打檔車 (cub-style step-through with a gearbox) and 速可達 scooters.
# Both are generic: no maker's shapes or badges.
PAINT = ["Oxblood enamel", "Petrol blue enamel", "Milk bar yellow", "Aged ivory", "Postal green", "Vermilion lacquer"]


def parked(ox, oy, paint, index, cub):
    """Nose to the kerb. Local +X is the nose, +Z up."""
    def L(x, y, z):
        return (ox - y, oy + x, .03 + z)

    def lbox(m, x0, x1, y0, y1, z0, z1):
        G.cuboid(m, [L(x1 if i & 1 else x0, y1 if i & 2 else y0, z1 if i & 4 else z0) for i in range(8)])

    def wheel(x, r, w):
        G.cylinder("Tyre rubber", L(x, 0, r), r, w, axis="X", segs=16)
        G.cylinder("Satin nickel", L(x, 0, r), r * .55, w + .02, axis="X", segs=12)

    if cub:  # 打檔車: big thin wheels, open underbone frame, engine slung under the step-through
        wheel(.6, .27, .08)
        wheel(-.6, .27, .08)
        for side in (-1, 1):  # telescopic fork
            G.rod("Satin nickel", L(.6, .06 * side, .27), L(.44, .06 * side, .9), .022)
        lbox(paint, .48, .76, -.06, .06, .52, .56)             # front mudguard
        lbox(paint, .3, .4, -.2, .2, .42, .86)                 # leg shield
        G.rod(paint, L(.36, 0, .86), L(.06, 0, .5), .06)       # underbone
        G.rod(paint, L(.06, 0, .5), L(-.2, 0, .62), .06)
        lbox("Satin nickel", -.12, .22, -.11, .11, .2, .44)    # engine
        lbox("Dark enamel", -.08, .16, -.13, .13, .28, .36)    # cylinder fins
        lbox("Dark enamel", -.62, -.02, .09, .13, .2, .3)      # chain case
        G.rod("Satin nickel", L(.14, -.15, .24), L(-.74, -.17, .34), .04)  # exhaust
        lbox(paint, -.62, -.08, -.15, .15, .5, .74)            # side covers
        lbox("Seat hide", -.66, -.04, -.14, .14, .74, .83)     # long seat
        lbox(paint, -.86, -.5, -.07, .07, .54, .58)            # rear mudguard
        lbox("Painted steel", -.9, -.52, -.15, .15, .84, .86)  # rack
        lbox("Lamp • vermilion silk", -.9, -.87, -.06, .06, .58, .64)
        G.rod("Dark enamel", L(.44, 0, .9), L(.42, 0, .98), .028)
        lbox("Dark enamel", .38, .46, -.36, .36, .98, 1.03)    # bars
        lbox(paint, .42, .58, -.1, .1, .9, 1.04)               # headlamp nacelle
        lbox("Lamp • tungsten", .58, .59, -.06, .06, .93, 1.01)
        mirror = (.4, .28, 1.02, .36, .3, 1.28)
    else:  # 速可達: small wheels, flat floorboard, bodywork wrapped round the engine
        wheel(.55, .19, .1)
        wheel(-.55, .19, .1)
        lbox(paint, -.25, .32, -.17, .17, .26, .34)            # floorboard
        lbox(paint, .3, .46, -.23, .23, .28, 1.0)              # apron
        lbox("Painted steel", .26, .3, -.15, .15, .7, .86)     # bag hook rail
        lbox(paint, .42, .7, -.08, .08, .36, .44)              # front fender
        lbox(paint, -.8, -.18, -.2, .2, .36, .8)               # rear body
        lbox("Dark enamel", -.6, -.3, .2, .21, .5, .62)        # cooling vent
        lbox("Seat hide", -.74, -.12, -.17, .17, .8, .9)       # seat
        lbox("Lamp • vermilion silk", -.83, -.8, -.08, .08, .6, .68)
        lbox("Painted steel", -.86, -.64, -.14, .14, .9, .92)  # rack
        G.rod("Satin nickel", L(-.2, .17, .32), L(-.74, .17, .42), .035)
        G.rod("Dark enamel", L(.42, 0, .95), L(.42, 0, 1.06), .03)
        lbox("Dark enamel", .38, .46, -.32, .32, 1.02, 1.08)  # bars
        lbox(paint, .42, .54, -.11, .11, .96, 1.12)            # headlamp cowl
        lbox("Lamp • tungsten", .54, .55, -.06, .06, 1.0, 1.08)
        mirror = (.4, .26, 1.07, .36, .3, 1.3)
    for side in (-1, 1):
        x0, y0, z0, x1, y1, z1 = mirror
        G.rod("Satin nickel", L(x0, y0 * side, z0), L(x1, y1 * side, z1), .008)
        lbox("Satin nickel", x1 - .02, x1 + .02, y1 * side - .05, y1 * side + .05, z1 - .02, z1 + .06)
    holder = bpy.data.objects.new(f"Parked scooter {index}", None)
    bpy.context.scene.collection.objects.link(holder)
    holder.parent = ROOT
    G.flush(f"Scooter {index}", holder)


rows = [(-38.9, 7), (-31.7, 4)]
i = 0
for start, count in rows:
    for k in range(count):
        parked(start + k * .74, -.84, PAINT[i % len(PAINT)], i, cub=i % 2 == 0)
        i += 1


# ---------- export ----------
export(ROOT, OUT)
