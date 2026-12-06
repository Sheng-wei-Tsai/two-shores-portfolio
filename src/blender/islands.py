"""Build the two islands (台灣 and 澳洲), the ocean crossing airliner and its clouds.

Run from the repository root:
  blender -b --python src/blender/islands.py

Everything is laid out in src/world.json in ride (three.js) ground coordinates [x, z]; this
script writes Blender (x, -z, height). The street strip from assets/two-shores.glb sits in a gap
in the Taiwan ground; the ride moves its Brisbane half onto the Australian island at runtime.
Colliders and street-lamp positions are exported as glTF extras on the root for the ride.
All buildings, liveries and signs are generic and made up.
"""
import json
import math
import os
import random
import sys

import bmesh
import bpy
from mathutils import Matrix, Vector
from mathutils.geometry import tessellate_polygon

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from kit import Geo, export, mat, shared_materials  # noqa: E402

WORLD = json.load(open(os.path.join(HERE, "..", "world.json")))
TW, AU = WORLD["islands"]
OUT = "assets/islands.glb"

bpy.ops.wm.read_factory_settings(use_empty=True)


def empty(name, parent=None):
    ob = bpy.data.objects.new(name, None)
    bpy.context.scene.collection.objects.link(ob)
    ob.parent = parent
    return ob


ROOT = empty("Islands")
GROUPS = {"tw": empty("Taiwan", ROOT), "au": empty("Australia", ROOT)}

M = shared_materials()
for name, rgb, rough, emit in [
    ("Island grass • Taiwan", (.33, .52, .22), .95, 0), ("Island grass • Australia", (.55, .58, .3), .95, 0),
    ("Forest • Taiwan", (.15, .33, .16), .9, 0), ("Mountain rock", (.42, .44, .37), .9, 0),
    ("Beach sand", (.88, .79, .6), 1, 0), ("Quay stone", (.6, .58, .53), .85, 0),
    ("Runway paint", (.95, .94, .9), .7, 0), ("Paddy water", (.42, .58, .6), .15, 0),
    ("Rice shoots", (.5, .72, .26), .9, 0), ("Roof tile • glazed", (.86, .42, .14), .45, 0),
    ("Terminal concrete", (.8, .76, .68), .85, 0), ("White steel", (.93, .93, .91), .35, 0),
    ("Tower glass", (.36, .52, .62), .12, 0), ("Tower glass • bronze", (.5, .44, .36), .15, 0),
    ("Palm trunk", (.47, .4, .3), .9, 0), ("Palm leaf", (.28, .5, .2), .8, 0),
    ("Banana leaf", (.45, .66, .24), .7, 0), ("Banyan leaf", (.2, .4, .18), .9, 0),
    ("Gum bark", (.86, .83, .76), .8, 0), ("Gum leaf", (.46, .56, .44), .9, 0),
    ("Airliner white", (.95, .95, .93), .3, 0), ("Livery red", (.78, .15, .13), .4, 0),
    ("Livery blue", (.12, .24, .5), .4, 0), ("Cloud", (1, 1, 1), 1, 0),
    ("Streetlamp glow", (1, .82, .55), .4, 1), ("Streetlamp LED", (.88, .94, 1), .3, 1),
    ("Lamp • office windows", (.98, .9, .72), .5, .5), ("Lamp • runway", (1, .8, .45), .4, .6),
    ("Lamp • wheel lights", (.85, .9, 1), .4, .6), ("Lamp • lighthouse", (1, .9, .6), .3, .8),
    ("Lamp • neon", (.35, 1, .55), .3, .9), ("Lagoon water", (.22, .66, .7), .08, 0),
    ("Letter cream", (.95, .9, .8), .55, 0), ("Hull white", (.92, .9, .85), .5, 0),
    ("Road yellow", (.93, .72, .13), .7, 0), ("Kerb red", (.78, .16, .12), .7, 0),
    ("Mirror orange", (.96, .46, .1), .5, 0), ("Golden rain leaf", (.33, .5, .2), .9, 0),
    ("Golden rain bloom", (.96, .79, .2), .8, 0), ("Golden rain capsule", (.88, .47, .38), .85, 0),
    # Seasonal trees: the ride recolours or hides these by month (TREES in src/season.js).
    ("Bare branch", (.3, .24, .18), .9, 0), ("Jacaranda crown", (.3, .16, .62), .85, 0),
    ("Kapok leaf", (.22, .42, .15), .9, 0), ("Kapok bloom", (.7, .05, .03), .8, 0),
    ("Cherry leaf", (.25, .45, .17), .9, 0), ("Cherry bloom", (.9, .3, .45), .8, 0),
    ("Flame leaf", (.2, .45, .12), .9, 0), ("Flame bloom", (.75, .03, .02), .8, 0),
    ("Poinciana leaf", (.2, .45, .12), .9, 0), ("Poinciana bloom", (.75, .03, .02), .8, 0),
    ("Tung leaf", (.22, .43, .16), .9, 0), ("Tung bloom", (.95, .94, .9), .8, 0), ("Tung petals", (.95, .94, .9), .9, 0),
    ("Sweetgum leaf", (.24, .44, .14), .9, 0), ("Frangipani bark", (.5, .47, .42), .9, 0),
    ("Frangipani leaf", (.2, .4, .12), .85, 0), ("Frangipani bloom", (.98, .9, .65), .8, 0),
    ("Bottlebrush leaf", (.16, .3, .12), .9, 0), ("Bottlebrush bloom", (.8, .06, .06), .8, 0),
    ("Wattle leaf", (.3, .42, .25), .9, 0), ("Wattle bloom", (.9, .55, .02), .8, 0),
    ("Shrub leaf", (.14, .33, .1), .9, 0), ("Azalea bloom", (.88, .22, .48), .8, 0),
]:
    M[name] = mat(name, rgb, rough, emit=emit, metal=.3 if "glass" in name else 0)
G = Geo(M)


# ---------- helpers in ride coordinates: (x, z) on the ground, h up ----------
def P(x, z, h=0.0):
    return (x, -z, h)


def oriented(pts, toward):
    """Reverse a face so its normal points along `toward` (Blender vector)."""
    a, b, c = (Vector(p) for p in pts[:3])
    return pts if (b - a).cross(c - a).dot(Vector(toward)) >= 0 else pts[::-1]


def up(m, pts, scale=1.0):
    G.face(m, oriented(pts, (0, 0, 1)), scale=scale)


def solid(m, faces):
    """Convex solid from faces; each face is turned away from the centroid."""
    allp = [Vector(p) for f in faces for p in f]
    c = sum(allp, Vector()) / len(allp)
    for f in faces:
        fc = sum((Vector(p) for p in f), Vector()) / len(f)
        G.face(m, oriented(f, fc - c))


def prism(m, pts, h0, h1):
    """Vertical prism over a convex ground polygon [(x, z)] from height h0 to h1."""
    lo, hi = [P(x, z, h0) for x, z in pts], [P(x, z, h1) for x, z in pts]
    sides = [[lo[i], lo[(i + 1) % len(pts)], hi[(i + 1) % len(pts)], hi[i]] for i in range(len(pts))]
    solid(m, [lo, hi, *sides])


def block(m, x0, x1, z0, z1, h0, h1):
    G.box(m, x0, x1, -z1, -z0, h0, h1)


def area(poly):
    return sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(poly, poly[1:] + poly[:1])) / 2


def inside(poly, x, z):
    hit = False
    for (x0, z0), (x1, z1) in zip(poly, poly[1:] + poly[:1]):
        if (z0 > z) != (z1 > z) and x < x0 + (z - z0) * (x1 - x0) / (z1 - z0):
            hit = not hit
    return hit


def edge_dist(poly, x, z):
    best = 1e9
    for (x0, z0), (x1, z1) in zip(poly, poly[1:] + poly[:1]):
        dx, dz = x1 - x0, z1 - z0
        t = max(0, min(1, ((x - x0) * dx + (z - z0) * dz) / (dx * dx + dz * dz)))
        best = min(best, math.hypot(x - x0 - t * dx, z - z0 - t * dz))
    return best


def in_rect(r, x, z, pad=0.0):
    return r[0] - pad <= x <= r[1] + pad and r[2] - pad <= z <= r[3] + pad


def smooth(e0, e1, v):
    t = max(0.0, min(1.0, (v - e0) / (e1 - e0)))
    return t * t * (3 - 2 * t)


COLLIDE = {"rects": [], "circles": []}
LAMPS = []


# ---------- ground, beaches and quay walls ----------
def ground(poly, m, hole=None, quay=lambda a, b: False):
    loops = [[Vector((x, z, 0)) for x, z in poly]]
    if hole:
        x0, x1, z0, z1 = hole
        loops.append([Vector(v) for v in ((x0, z0, 0), (x1, z0, 0), (x1, z1, 0), (x0, z1, 0))])
    verts = [v for loop in loops for v in loop]
    for tri in tessellate_polygon(loops):
        up(m, [P(verts[i].x, verts[i].y) for i in tri], scale=4)
    # Beach: a band sloping under the sea all round; a vertical quay where the river runs past.
    sign = 1 if area(poly) > 0 else -1
    n = len(poly)
    normals = []
    for i in range(n):
        (ax, az), (bx, bz) = poly[i], poly[(i + 1) % n]
        ln = math.hypot(bx - ax, bz - az)
        normals.append((sign * (bz - az) / ln, -sign * (bx - ax) / ln))
    for i in range(n):
        a, b = poly[i], poly[(i + 1) % n]
        nx, nz = normals[i]
        if quay(a, b):
            G.face("Quay stone", oriented([P(*a, 0), P(*b, 0), P(*b, -.7), P(*a, -.7)], (nx, -nz, 0)))
            continue
        w = 3.2
        quad = [P(*a, 0), P(*b, 0), P(b[0] + nx * w, b[1] + nz * w, -.55), P(a[0] + nx * w, a[1] + nz * w, -.55)]
        up("Beach sand", quad, scale=3)
        if not quay(poly[i - 1], a):  # fill the wedge between this band and the previous one
            pnx, pnz = normals[i - 1]
            up("Beach sand", [P(*a, 0), P(a[0] + pnx * w, a[1] + pnz * w, -.55), P(a[0] + nx * w, a[1] + nz * w, -.55)])


def channel(a, b):
    return abs(a[0] - b[0]) < .01 and (abs(a[0] - 57.2) < .01 or abs(a[0] - 48.6) < .01)


def notch(a, b):
    return channel(a, b) or (a[0] > 57.3 and b[0] > 57.3 and 108 < a[1] < 122 and 108 < b[1] < 122) \
        or (abs(a[0] - 76.95) < .01 and abs(b[0] - 76.95) < .01)


sx0, sx1, sz0, sz1 = TW["strip"]
ground(TW["land"], "Island grass • Taiwan", hole=(sx0 + .05, sx1 - .05, sz0 + .05, sz1 - .05))
G.flush("Ground", GROUPS["tw"])
ground(AU["land"], "Island grass • Australia", quay=notch)
ground(AU["bank"], "Island grass • Australia", quay=channel)
G.flush("Ground", GROUPS["au"])


# ---------- roads, runways and aprons ----------
# The street GLBs (two-shores.glb, dexing-east-road.glb) paint their lane line at 4.2..4.3 from the
# street's edge, in ivory dashes 2 m apart. The island roads that carry the street on east and west use
# the same line, dashes and phase, so the paint runs straight through the joins (measured in the ride).
# Where the street's own dashes stop short of its end, the road's dashes run on over the street's asphalt.
# Street z0: (line z0, line z1, x span of the street's own dashes, dash-end phase west of it, east of it).
STREET_LINE = {0: (4.2, 4.3, (-40.41, 6.51), .5, .5), 115: (119.2, 119.3, (48.84, 76.07), 1.78, .07)}


def road(r, lines=True, m="Asphalt aggregate"):
    x0, x1, z0, z1 = r
    up(m, [P(x0, z0, .012), P(x1, z0, .012), P(x1, z1, .012), P(x0, z1, .012)], scale=3)
    if not lines:
        return
    along_x = (x1 - x0) >= (z1 - z0)
    street = next((v for k, v in STREET_LINE.items() if along_x and abs(z0 - k) < .5), None)
    if street:
        la, lb, (s0, s1), west, east = street
        phase = west if x1 < s0 else east
        e = phase + 2 * math.ceil((x0 - 1.3 - phase) / 2)
        while e <= x1 + 1.3:
            a = e - .9
            if a >= x0 - 1.3 and (e < s0 or a > s1):  # .05 up: above the street's asphalt where it overhangs
                up("Aged ivory", [P(a, la, .05), P(e, la, .05), P(e, lb, .05), P(a, lb, .05)])
            e += 2
    elif along_x:
        zc = (z0 + z1) / 2
        x = x0 + .6
        while x + 1.2 < x1:
            up("Runway paint", [P(x, zc - .05, .016), P(x + 1.2, zc - .05, .016), P(x + 1.2, zc + .05, .016), P(x, zc + .05, .016)])
            x += 2.6
    else:
        xc = (x0 + x1) / 2
        z = z0 + .6
        while z + 1.2 < z1:
            up("Runway paint", [P(xc - .05, z, .016), P(xc + .05, z, .016), P(xc + .05, z + 1.2, .016), P(xc - .05, z + 1.2, .016)])
            z += 2.6


def runway(rw):
    x0, x1, z = rw["x0"], rw["x1"], rw["z"]
    road((x0, x1, z - 3.5, z + 3.5), lines=False)
    road(rw["apron"], lines=False)
    for zz in (z - 3.2, z + 3.1):  # edge lines
        up("Runway paint", [P(x0 + 1, zz, .016), P(x1 - 1, zz, .016), P(x1 - 1, zz + .1, .016), P(x0 + 1, zz + .1, .016)])
    x = x0 + 6
    while x + 2 < x1 - 6:  # centreline
        up("Runway paint", [P(x, z - .07, .016), P(x + 2, z - .07, .016), P(x + 2, z + .07, .016), P(x, z + .07, .016)])
        x += 4
    for end, d in ((x0 + 1.2, 1), (x1 - 1.2, -1)):  # threshold piano keys
        for k in range(8):
            zz = z - 2.8 + k * .74 + (.4 if k >= 4 else 0)
            if k == 4:
                continue
            xa, xb = sorted((end, end + d * 2.4))
            up("Runway paint", [P(xa, zz, .016), P(xb, zz, .016), P(xb, zz + .32, .016), P(xa, zz + .32, .016)])
    x = x0 + .5
    while x < x1:  # edge lights
        for zz in (z - 3.65, z + 3.65):
            block("Painted steel", x - .05, x + .05, zz - .05, zz + .05, 0, .12)
            block("Lamp • runway", x - .06, x + .06, zz - .06, zz + .06, .12, .18)
        x += 4


for island, key in ((TW, "tw"), (AU, "au")):
    for r in island["roads"]:
        road(r)
    runway(island["runway"])
    for r in island.get("paved", []):  # harbour, night-market lane and project plazas
        x0, x1, z0, z1 = r
        up("Quay stone" if x0 < -110 else "Washed terrazzo", [P(x0, z0, .01), P(x1, z0, .01), P(x1, z1, .01), P(x0, z1, .01)], scale=2)
    if "beach" in island:
        up("Beach sand", [P(x, z, .011) for x, z in island["beach"]], scale=3)
    G.flush("Roads", GROUPS[key])


# ---------- street lamps (dark by day; the ride lights them at dusk) ----------
def streetlamp(x, z, arm, led):
    """Pole at (x, z), arm (dx, dz) pointing over the road."""
    dx, dz = arm
    pole = "Brushed aluminium" if led else "Painted steel"
    G.cylinder(pole, P(x, z, 2.6), .09 if led else .11, 5.2, segs=8, r2=.06 if led else .09)
    hx, hz = x + dx, z + dz
    G.rod(pole, P(x, z, 5.0), P(hx, hz, 5.15 if led else 5.3), .04)
    if led:
        block("Brushed aluminium", hx - .3, hx + .3, hz - .14, hz + .14, 5.14, 5.22)
        block("Streetlamp LED", hx - .27, hx + .27, hz - .12, hz + .12, 5.04, 5.14)
    else:
        block("Painted steel", hx - .16, hx + .16, hz - .2, hz + .2, 5.24, 5.38)
        block("Streetlamp glow", hx - .14, hx + .14, hz - .18, hz + .18, 5.1, 5.24)
    LAMPS.append([round(hx, 2), 5.1, round(hz, 2), "led" if led else "tungsten"])
    COLLIDE["circles"].append([round(x, 2), round(z, 2), .16])


for x in list(range(-104, -43, 10)) + [-17, -7, 3, 12, 22, 32, 42]:
    streetlamp(x, 6.7, (0, -1.5), False)
for z in range(10, 26, 8):
    streetlamp(-18.4, z, (-1.4, 0), False)
G.flush("Lamps", GROUPS["tw"])
for x in [30, 39, 47.5, 59, 67, 75, 84, 93, 102, 111, 120, 129, 138]:
    streetlamp(x, 121.7, (0, -1.5), True)
for z in (124, 130):
    streetlamp(83.6, z, (-1.4, 0), True)
G.flush("Lamps", GROUPS["au"])
# The Dexing East Road poles carry their own heads (src/blender/dexing.py).
for px in (-40.4, -31.1, -21.2):
    LAMPS.append([px, 5.15, 1.25, "tungsten"])


# ---------- Taiwan: central range behind the street ----------
def seg_dist(x, z, a, b):
    dx, dz = b[0] - a[0], b[1] - a[1]
    t = max(0, min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)))
    return math.hypot(x - a[0] - t * dx, z - a[1] - t * dz)


def rect_dist(r, x, z):
    return math.hypot(max(r[0] - x, 0, x - r[1]), max(r[2] - z, 0, z - r[3]))


def mountain_h(x, z):
    """中央山脈: a ridge along TW["spine"], flat by the coast (room for the ring road) and round the town."""
    if not inside(TW["land"], x, z):
        return 0.0
    sp = TW["spine"]
    s = min(seg_dist(x, z, sp[i], sp[i + 1]) for i in range(len(sp) - 1))
    ridge = 17 * math.exp(-(s / 13) ** 2)
    hills = 2.6 * (math.sin(x * .23 + 1.3) * math.cos(z * .31) + .6 * math.sin(x * .41 - z * .17))
    c = min(rect_dist(r, x, z) for r in TW["flat"])
    h = (ridge + hills * min(1, ridge / 6) + 1.5) * smooth(10.5, 20, edge_dist(TW["land"], x, z)) * smooth(3, 13, c)
    return max(0.0, h)


STEP = 2.0
xs = [-146 + i * STEP for i in range(116)]
zs = [-58 + j * STEP for j in range(55)]
H = {(x, z): mountain_h(x, z) for x in xs for z in zs}
for x in xs[:-1]:
    for z in zs[:-1]:
        c = [(x, z), (x + STEP, z), (x + STEP, z + STEP), (x, z + STEP)]
        hs = [H[k] for k in c]
        if max(hs) < .05:
            continue
        for tri in ((0, 1, 2), (0, 2, 3)):
            hm = sum(hs[i] for i in tri) / 3
            m = "Island grass • Taiwan" if hm < 1.6 else "Forest • Taiwan" if hm < 12 else "Mountain rock"
            up(m, [P(*c[i], hs[i]) for i in tri])

# 透天厝 town houses along the east road, backing onto the foothills.
for i, x in enumerate([10.2, 14.4, 18.6]):
    tile = ["Old ochre limewash", "Washed terrazzo", "Faded apricot stucco"][i]
    block(tile, x, x + 3.8, -10.5, -6.8, 0, 5.6 + .8 * (i % 2))
    block("Smoke blue window", x + .5, x + 3.3, -6.8, -6.77, 1.9, 3.0)
    block("Smoke blue window", x + .5, x + 3.3, -6.8, -6.77, 3.6, 4.7)
    block("Painted steel", x + .3, x + 3.5, -6.8, -6.4, 1.6, 1.68)
    block("Oxide iron roof", x - .1, x + 3.9, -10.6, -6.7, 5.6 + .8 * (i % 2), 5.7 + .8 * (i % 2))
    block("Vermilion lacquer", x + 1.2, x + 2.6, -6.8, -6.77, 0, 1.4)
    COLLIDE["rects"].append([round(x - .1, 2), round(x + 3.9, 2), -10.6, -6.4])

# ---------- Taiwan: rice paddies ----------
px0, px1, pz0, pz1 = TW["blocks"][1]
cols, rows = 4, 3
for i in range(cols):
    for j in range(rows):
        a0, a1 = px0 + i * (px1 - px0) / cols, px0 + (i + 1) * (px1 - px0) / cols
        b0, b1 = pz0 + j * (pz1 - pz0) / rows, pz0 + (j + 1) * (pz1 - pz0) / rows
        block("Island grass • Taiwan", a0, a1, b0, b0 + .3, 0, .14)  # dikes
        block("Island grass • Taiwan", a0, a0 + .3, b0, b1, 0, .14)
        up("Paddy water", [P(a0 + .3, b0 + .3, .04), P(a1, b0 + .3, .04), P(a1, b1, .04), P(a0 + .3, b1, .04)])
        z = b0 + .7
        while z < b1 - .3:
            block("Rice shoots", a0 + .6, a1 - .3, z, z + .12, .04, .2 + .04 * ((i + j) % 2))
            z += .55
block("Island grass • Taiwan", px0, px1, pz1 - .3, pz1, 0, .14)
block("Island grass • Taiwan", px1 - .3, px1, pz0, pz1, 0, .14)
# A brick farm shed on the corner of the paddies.
block("Faded apricot stucco", px1 + .6, px1 + 4.6, pz0 + 1, pz0 + 4, 0, 2.6)
prism("Oxide iron roof", [(px1 + .4, pz0 + .8), (px1 + 4.8, pz0 + .8), (px1 + 4.8, pz0 + 4.2), (px1 + .4, pz0 + 4.2)], 2.6, 2.72)
COLLIDE["rects"].append([px1 + .6, px1 + 4.6, pz0 + 1, pz0 + 4])

# ---------- Taiwan: neighbourhood temple ----------
tx0, tx1, tz0, tz1 = TW["blocks"][2]
tc = (tx0 + tx1) / 2
block("Washed terrazzo", tx0, tx1, tz0, tz1, 0, .45)
block("Washed terrazzo", tc - 1.6, tc + 1.6, tz0 - 1.2, tz0, 0, .25)  # steps
block("Aged ivory", tx0 + .8, tx1 - .8, tz0 + 2.2, tz1 - .6, .45, 3.1)
for k in range(5):  # vermilion columns along the porch
    cx = tx0 + 1.1 + k * (tx1 - tx0 - 2.2) / 4
    G.cylinder("Vermilion lacquer", P(cx, tz0 + 1.2, 1.75), .16, 2.6, segs=10)
block("Vermilion lacquer", tx0 + 2.6, tx1 - 2.6, tz0 + 2.18, tz0 + 2.2, .45, 2.6)  # doors
block("Sign brass", tx0 + 2.9, tx1 - 2.9, tz0 + 2.16, tz0 + 2.18, 1.0, 2.2)


def hip_roof(x0, x1, z0, z1, h0, h1, inset):
    pts = [(x0, z0), (x1, z0), (x1, z1), (x0, z1)]
    top = [(x0 + inset, (z0 + z1) / 2), (x1 - inset, (z0 + z1) / 2)]
    G.face("Roof tile • glazed", oriented([P(x0, z0, h0), P(x1, z0, h0), P(*top[1], h1), P(*top[0], h1)], (0, 1, 1)))
    G.face("Roof tile • glazed", oriented([P(x1, z1, h0), P(x0, z1, h0), P(*top[0], h1), P(*top[1], h1)], (0, -1, 1)))
    G.face("Roof tile • glazed", oriented([P(x0, z1, h0), P(x0, z0, h0), P(*top[0], h1)], (-1, 0, 1)))
    G.face("Roof tile • glazed", oriented([P(x1, z0, h0), P(x1, z1, h0), P(*top[1], h1)], (1, 0, 1)))
    block("Roof tile • glazed", pts[0][0], pts[1][0], z0, z1, h0 - .12, h0)
    # Ridge with upswept swallowtail ends.
    G.rod("Jade ceramic mosaic", P(top[0][0], top[0][1], h1 + .06), P(top[1][0], top[1][1], h1 + .06), .09)
    for (ex, ez), d in ((top[0], -1), (top[1], 1)):
        G.rod("Jade ceramic mosaic", P(ex, ez, h1 + .06), P(ex + d * .9, ez, h1 + .75), .07)


hip_roof(tx0 - .3, tx1 + .3, tz0 + .4, tz1 + .2, 3.1, 4.4, 2.2)
hip_roof(tc - 2.2, tc + 2.2, tz0 + 1.4, tz1 - 1.6, 4.5, 5.4, 1.2)
block("Aged ivory", tc - 1.6, tc + 1.6, tz0 + 2.6, tz1 - 2.4, 4.3, 4.6)
G.cylinder("Sign brass", P(tc, tz0 - 2.2, .5), .45, 1.0, segs=10, r2=.55)  # incense burner
G.cylinder("Sign brass", P(tc, tz0 - 2.2, 1.15), .25, .3, segs=8, r2=.1)
for k, x in enumerate([tx0 + 1.1, tx1 - 1.1]):
    G.cylinder("Lamp • vermilion silk", P(x, tz0 + 1.2, 2.55), .2, .38, segs=10)
    LAMPS.append([round(x, 2), 2.5, tz0 + 1.2, "shop"])
COLLIDE["rects"].append([tc - .6, tc + .6, tz0 - 2.8, tz0 - 1.6])

# ---------- Taiwan: 1990s airport (runway only; the terminal and tower came out to keep the street in view) ----------

# ---------- Taiwan: fishing harbour, pier and lighthouse on the west coast ----------
HB = TW["harbour"]
qx0, qx1, qz0, qz1 = HB["pier"]
block("Oiled cypress", qx0, qx1, qz0, qz1, -.08, .02)  # deck, flush with the quay so the bike rides on
x = qx0 + .4
while x < qx1:
    for zz in (qz0 + .15, qz1 - .15):
        G.cylinder("Oiled cypress", P(x, zz, -.5), .1, .9, segs=6)
    x += 2.2
for zz in (qz0, qz1):  # low kerbs either side
    block("Painted steel", qx0, qx1, zz - .04, zz + .04, .02, .16)
for k in range(4):  # mooring bollards along the quay edge
    G.cylinder("Dark enamel", P(-120.4, -14 + k * 4.2, .2), .12, .4, segs=8)
    COLLIDE["circles"].append([-120.4, round(-14 + k * 4.2, 2), .14])
LX, LZ = HB["lighthouse"]
G.cylinder("Washed terrazzo", P(LX, LZ, .25), 1.5, .5, segs=14)
G.cylinder("Hull white", P(LX, LZ, 4.0), 1.0, 7.0, segs=14, r2=.68)
for h0 in (1.6, 4.4):  # red bands
    r0 = 1.0 - (h0 + .5) / 7 * .32
    G.cylinder("Livery red", P(LX, LZ, h0 + 1.0), r0 + .015, 1.1, segs=14, r2=r0 - .035)
G.cylinder("Painted steel", P(LX, LZ, 7.55), .95, .1, segs=14)
G.cylinder("Tower glass", P(LX, LZ, 8.05), .62, .9, segs=10)
G.cylinder("Lamp • lighthouse", P(LX, LZ, 8.05), .3, .55, segs=8)
G.cylinder("Livery red", P(LX, LZ, 8.85), .72, .7, segs=10, r2=0)
COLLIDE["circles"].append([LX, LZ, 1.5])
ROOT["lighthouse"] = json.dumps([LX, 8.05, LZ])

# ---------- Taiwan: 廟口夜市, a night-market lane in front of the temple ----------
MK = TW["market"]
lz0, lz1 = MK["lane"]
stall_x = []
x = MK["x0"] + .4
while x + 3 < MK["x1"]:
    if not (x + 3 > MK["gap"][0] and x < MK["gap"][1]):
        stall_x.append(x)
    x += 3.35
CANOPY = ["Vermilion lacquer", "Aged ivory", "Postal green", "Milk bar yellow", "Petrol blue enamel"]
for row, (sz0, sz1, front) in enumerate([(lz0 - 3.2, lz0 - .4, lz0 - .4), (lz1 + .4, lz1 + 3.2, lz1 + .4)]):
    for k, x in enumerate(stall_x):
        canopy = CANOPY[(k + row * 2) % len(CANOPY)]
        block("Oiled cypress", x + .2, x + 2.8, sz0 + .3, sz1 - .3, 0, .95)  # counter
        block("Washed terrazzo", x + .15, x + 2.85, sz0 + .25, sz1 - .25, .95, 1.0)
        for px in (x + .15, x + 2.85):
            for pz in (sz0 + .2, sz1 - .2):
                block("Painted steel", px - .04, px + .04, pz - .04, pz + .04, 0, 2.45)
        for s in range(6):  # striped awning
            a0 = x + s * .5
            block(canopy if s % 2 == 0 else "Aged ivory", a0, a0 + .5, sz0, sz1, 2.45, 2.55)
        block("Lamp • tungsten", x + .3, x + 2.7, front - .05 if row == 0 else front, front + .05 if row == 1 else front, 2.3, 2.4)
        for f in range(3):  # bowls and steamers on the counter
            G.blob(["Aged ivory", "Sign brass", "Vermilion lacquer"][(f + k) % 3], P(x + .6 + f * .85, (sz0 + sz1) / 2, 1.12), (.22, .22, .14), seed=k * 7 + f)
        COLLIDE["rects"].append([round(x + .1, 2), round(x + 2.9, 2), round(sz0 + .15, 2), round(sz1 - .15, 2)])
# Strings of red lanterns across the lane.
for x in stall_x[::2]:
    G.rod("Dark enamel", P(x + 1.5, lz0 - .4, 2.5), P(x + 1.5, lz1 + .4, 2.5), .012)
    for k in range(4):
        G.cylinder("Lamp • vermilion silk", P(x + 1.5, lz0 + .1 + k * (lz1 - lz0 - .2) / 3, 2.25), .16, .3, segs=8)
    LAMPS.append([round(x + 1.5, 2), 2.25, (lz0 + lz1) / 2, "shop"])

# ---------- Taiwan: a glass betel-nut kiosk with a neon strip on the east road ----------
kx0, kx1, kz0, kz1 = TW["kiosk"]
block("Tower glass", kx0, kx1, kz0, kz1, 0, 2.3)
block("White steel", kx0 - .1, kx1 + .1, kz0 - .1, kz1 + .1, 2.3, 2.45)
block("Lamp • neon", kx0, kx1, kz0 - .12, kz0 - .08, 2.1, 2.22)
block("Lamp • neon", kx0 - .12, kx0 - .08, kz0, kz1, 2.1, 2.22)
COLLIDE["rects"].append([kx0, kx1, kz0, kz1])
G.flush("Taiwan", GROUPS["tw"])

# Fishing boats: each its own object so the ride can rock it on the swell.
BOATS = empty("Boats", ROOT)
for k, (bx, bz) in enumerate(HB["boats"]):
    hull = ["Petrol blue enamel", "Vermilion lacquer", "Postal green"][k]
    boat = empty(f"Boat {k}", BOATS)
    boat.location = (bx, -bz, 0)
    L, W = 3.6, 1.3
    deck = [(-L / 2, -W / 2), (L / 2 - .5, -W / 2), (L / 2, 0), (L / 2 - .5, W / 2), (-L / 2, W / 2)]
    keel = [(x * .8, y * .55) for x, y in deck]
    lo, hi = [(x, y, -.35) for x, y in keel], [(x, y, .3) for x, y in deck]
    solid(hull, [lo, hi] + [[lo[i], lo[(i + 1) % 5], hi[(i + 1) % 5], hi[i]] for i in range(5)])
    G.box("Hull white", -L / 2 + .1, L / 2 - .6, -W / 2 + .05, W / 2 - .05, .3, .34)
    G.box("Hull white", -.9, .2, -.4, .4, .34, 1.2)
    G.box("Smoke blue window", .2, .22, -.3, .3, .8, 1.1)
    G.rod("Painted steel", (-.4, 0, 1.2), (-.4, 0, 2.6), .04)
    G.flush(f"Boat {k}", boat)


# ---------- Australia: CBD across the road ----------
rnd = random.Random(11)
# Mid-rise and spread out, so the camera can see the rider in the lanes between them.
# One row only (the back rows hid the rider in the lanes behind it); jacarandas fill in behind.
for z0, z1, hmin, hmax, x, xend in [(98.5, 105.5, 5, 9, 58.5, 91), (98.5, 105.5, 6, 11, 106.5, 133)]:
    while x < xend:
        w = rnd.uniform(4.2, 6.8)
        d = rnd.uniform(4.5, z1 - z0)
        zc = rnd.uniform(z0 + d / 2, z1 - d / 2)
        h = rnd.uniform(hmin, hmax)
        glass = "Tower glass" if rnd.random() < .6 else "Tower glass • bronze"
        bx0, bx1, bz0, bz1 = x, x + w, zc - d / 2, zc + d / 2
        block(glass, bx0, bx1, bz0, bz1, 0, h)
        COLLIDE["rects"].append([round(bx0 - .1, 2), round(bx1 + .1, 2), round(bz0 - .1, 2), round(bz1 + .1, 2)])
        block("White steel", bx0 - .1, bx1 + .1, bz0 - .1, bz1 + .1, h, h + .35)
        f = 1.2
        while f < h - .8:  # lit floor bands on the faces the camera sees
            block("Lamp • office windows", bx0 + .25, bx1 - .25, bz1, bz1 + .02, f, f + .38)
            block("Lamp • office windows", bx1, bx1 + .02, bz0 + .25, bz1 - .25, f, f + .38)
            block("Lamp • office windows", bx0 - .02, bx0, bz0 + .25, bz1 - .25, f, f + .38)
            f += 1.05
        if h > 12 and rnd.random() < .6:
            G.rod("White steel", P((bx0 + bx1) / 2, zc, h + .35), P((bx0 + bx1) / 2, zc, h + 3.2), .06)
        x = bx1 + rnd.uniform(3.0, 4.6)

# ---------- Australia: Queenslanders on the west bank ----------
for k, (hx, hz) in enumerate([(31, 125), (38.5, 125.5), (31.5, 133), (39, 134), (34, 142), (41.5, 143.5)]):
    wb = ["Weatherboards • eucalypt", "Aged ivory", "Faded apricot stucco"][k % 3]
    for sx in (hx + .3, hx + 4.1):
        for sz in (hz + .3, hz + 3.9):
            block("Oiled cypress", sx - .1, sx + .1, sz - .1, sz + .1, 0, .9)  # stumps
    block(wb, hx, hx + 4.4, hz, hz + 4.2, .9, 3.2)
    block("Oiled cypress", hx - .2, hx + 4.6, hz + 4.2, hz + 5.4, .9, 1.0)  # verandah deck
    block("Aged ivory", hx - .2, hx + 4.6, hz + 5.3, hz + 5.4, 1.0, 1.6)   # balustrade
    for sx in (hx - .1, hx + 2.2, hx + 4.5):
        block("Aged ivory", sx - .05, sx + .05, hz + 5.3, hz + 5.4, 1.0, 2.9)
    block("Smoke blue window", hx + .6, hx + 1.6, hz + 4.2, hz + 4.22, 1.6, 2.6)
    block("Smoke blue window", hx + 2.8, hx + 3.8, hz + 4.2, hz + 4.22, 1.6, 2.6)
    hip_roof_m = "Oxide iron roof"
    top = [(hx + 1.2, hz + 2.7), (hx + 3.2, hz + 2.7)]
    for pts, n in (([(hx - .3, hz - .3), (hx + 4.7, hz - .3)], (0, 1, 1)), ([(hx + 4.7, hz + 5.6), (hx - .3, hz + 5.6)], (0, -1, 1))):
        G.face(hip_roof_m, oriented([P(*pts[0], 2.9), P(*pts[1], 2.9), P(*top[1 if n[1] > 0 else 0], 4.4),
                                     P(*top[0 if n[1] > 0 else 1], 4.4)], n))
    G.face(hip_roof_m, oriented([P(hx - .3, hz + 5.6, 2.9), P(hx - .3, hz - .3, 2.9), P(*top[0], 4.4)], (-1, 0, 1)))
    G.face(hip_roof_m, oriented([P(hx + 4.7, hz - .3, 2.9), P(hx + 4.7, hz + 5.6, 2.9), P(*top[1], 4.4)], (1, 0, 1)))
    COLLIDE["rects"].append([hx - .3, hx + 4.7, hz - .3, hz + 5.6])

# ---------- Australia: big wheel on the river parkland ----------
WX, WZ, WR, WH = 98.0, 106.0, 5.4, 6.6
for side in (-1, 1):
    G.rod("White steel", P(WX - 3.2, WZ + side * .9, 0), P(WX, WZ + side * .45, WH), .1)
    G.rod("White steel", P(WX + 3.2, WZ + side * .9, 0), P(WX, WZ + side * .45, WH), .1)
G.cylinder("White steel", P(WX, WZ, WH), .35, 1.0, axis="Y", segs=10)
N = 24
rim = [(WX + WR * math.cos(2 * math.pi * i / N), WH + WR * math.sin(2 * math.pi * i / N)) for i in range(N)]
for zz in (WZ - .3, WZ + .3):
    for i in range(N):
        (ax, ah), (bx, bh) = rim[i], rim[(i + 1) % N]
        G.rod("White steel", P(ax, zz, ah), P(bx, zz, bh), .05)
for i in range(0, N, 2):
    G.rod("White steel", P(WX, WZ, WH), P(rim[i][0], WZ, rim[i][1]), .03)
    gx, gh = rim[i]
    block("Tower glass", gx - .35, gx + .35, WZ - .35, WZ + .35, gh - .85, gh - .2)
    block("White steel", gx - .38, gx + .38, WZ - .38, WZ + .38, gh - .2, gh - .12)
for i in range(N):
    ax, ah = rim[i]
    block("Lamp • wheel lights", ax - .07, ax + .07, WZ + .3, WZ + .38, ah - .07, ah + .07)
block("Washed terrazzo", WX - 4, WX + 4, WZ - 2, WZ + 2, 0, .1)
COLLIDE["rects"].append([WX - 3.4, WX + 3.4, WZ - 1.1, WZ + 1.1])

# ---------- Australia: modern airport ----------
ax0, ax1, az0, az1 = AU["blocks"][0]
block("Tower glass", ax0, ax1, az0, az1, 0, 4.2)
for k in range(6):  # wave roof in shallow folds
    a0, a1 = ax0 - .6 + k * (ax1 - ax0 + 1.2) / 6, ax0 - .6 + (k + 1) * (ax1 - ax0 + 1.2) / 6
    h0, h1 = 4.4 + .5 * (k % 2), 4.4 + .5 * ((k + 1) % 2)
    G.face("White steel", oriented([P(a0, az0 - 1.6, h0), P(a1, az0 - 1.6, h1), P(a1, az1 + 1.4, h1), P(a0, az1 + 1.4, h0)], (0, 0, 1)))
    G.face("White steel", oriented([P(a0, az0 - 1.6, h0 - .15), P(a1, az0 - 1.6, h1 - .15), P(a1, az1 + 1.4, h1 - .15), P(a0, az1 + 1.4, h0 - .15)], (0, 0, -1)))
for x in range(int(ax0), int(ax1) + 1, 2):  # mullions and roof columns
    block("White steel", x - .04, x + .04, az1, az1 + .04, 0, 4.2)
    block("White steel", x - .04, x + .04, az0 - .04, az0, 0, 4.2)
for x in (ax0 + .5, ax1 - .5):
    for z in (az0 - 1.2, az1 + 1.0):
        G.cylinder("White steel", P(x, z, 2.3), .12, 4.6, segs=8)
tx0, tx1, tz0, tz1 = AU["blocks"][1]
tcx, tcz = (tx0 + tx1) / 2, (tz0 + tz1) / 2
G.cylinder("White steel", P(tcx, tcz, 3.6), 1.2, 7.2, segs=12, r2=.75)
G.cylinder("Tower glass", P(tcx, tcz, 7.8), 1.4, 1.2, segs=12, r2=1.6)
G.cylinder("White steel", P(tcx, tcz, 8.5), 1.7, .2, segs=12, r2=1.2)

# ---------- Australia: parkland lagoon, a swimming beach with a lifeguard tower ----------
lx0, lx1, lz0, lz1 = AU["blocks"][2]
block("Beach sand", lx0 - 1.2, lx1 + 1.2, lz0 - 1.2, lz1 + 1.2, 0, .06)
block("Washed terrazzo", lx0, lx1, lz0, lz1, .06, .3)
up("Lagoon water", [P(lx0 + .35, lz0 + .35, .26), P(lx1 - .35, lz0 + .35, .26), P(lx1 - .35, lz1 - .35, .26), P(lx0 + .35, lz1 - .35, .26)])
LGX, LGZ = AU["lifeguard"]
for sx in (LGX - .8, LGX + .8):
    for sz in (LGZ - .7, LGZ + .7):
        G.rod("White steel", P(sx, sz, 0), P(sx * .9 + LGX * .1, sz * .9 + LGZ * .1, 2.1), .05)
block("Oiled cypress", LGX - 1.1, LGX + 1.1, LGZ - 1, LGZ + 1, 2.0, 2.12)
block("Milk bar yellow", LGX - .85, LGX + .85, LGZ - .75, LGZ + .75, 2.12, 3.4)
block("Smoke blue window", LGX - .7, LGX + .7, LGZ + .75, LGZ + .77, 2.6, 3.2)
block("Livery red", LGX - 1.15, LGX + 1.15, LGZ - 1.05, LGZ + 1.05, 3.4, 3.55)
G.rod("Painted steel", P(LGX + .5, LGZ + 1.05, 0), P(LGX + .5, LGZ + 2.6, 0), .04)  # ladder rails
G.rod("Painted steel", P(LGX + 1.0, LGZ - 1.0, 3.55), P(LGX + 1.0, LGZ - 1.0, 5.2), .03)
block("Livery red", LGX + 1.03, LGX + 1.05, LGZ - 1.0, LGZ - .1, 4.6, 5.1)
block("Milk bar yellow", LGX + 1.03, LGX + 1.05, LGZ - 1.0, LGZ - .1, 4.6, 4.85)
COLLIDE["rects"].append([LGX - 1, LGX + 1, LGZ - .9, LGZ + .9])
for k, (ux, uz) in enumerate([(92, 199.2), (98.5, 197.8), (118, 189.8), (124.5, 187.6), (103.5, 198.4)]):
    G.cylinder("Brushed aluminium", P(ux, uz, 1.05), .04, 2.1, segs=6)
    G.cylinder(["Vermilion lacquer", "Petrol blue enamel", "Milk bar yellow"][k % 3], P(ux, uz, 2.15), 1.15, .45, segs=10, r2=.02)
    COLLIDE["circles"].append([ux, uz, .12])
G.flush("Australia", GROUPS["au"])


# ---------- Taiwan: 環台公路, the ring road round the coast, with the island's road furniture ----------
# Catmull-Rom through TW["track"]["ctrl"]; the ride samples the same curve (src/strays.js).
TRACK = TW["track"]
TW_W = TRACK["width"]


def _cr(p0, p1, p2, p3, t):
    return tuple(.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t ** 3)
                 for a, b, c, d in zip(p0, p1, p2, p3))


_c = TRACK["ctrl"]
LOOP = [_cr(_c[i - 1], _c[i], _c[(i + 1) % len(_c)], _c[(i + 2) % len(_c)], k / 12) for i in range(len(_c)) for k in range(12)]
NL = len(LOOP)


def frame_at(i):
    """Point, unit tangent and left normal (x, z) at sample i."""
    (x0, z0), (x1, z1) = LOOP[(i - 1) % NL], LOOP[(i + 1) % NL]
    d = math.hypot(x1 - x0, z1 - z0)
    tx, tz = (x1 - x0) / d, (z1 - z0) / d
    return LOOP[i % NL], (tx, tz), (tz, -tx)


def bend(i):
    """Signed turn (radians) across a few samples: + turns toward the left normal."""
    _, (ax, az), _ = frame_at(i - 2)
    _, (bx, bz), _ = frame_at(i + 2)
    return math.atan2(ax * bz - az * bx, ax * bx + az * bz) * -1


def track_dist(x, z):
    return min(math.hypot(x - a, z - b) for a, b in LOOP)


def ribbon(m, off0, off1, h, i0=0, i1=NL, every=1, on=1):
    """Strip between lateral offsets off0..off1 from sample i0 to i1 (dashed when every > on)."""
    for i in range(i0, i1):
        if (i - i0) % every >= on:
            continue
        (p, _, n), (q, _, n2) = frame_at(i), frame_at(i + 1)
        up(m, [P(p[0] + n[0] * off0, p[1] + n[1] * off0, h), P(q[0] + n2[0] * off0, q[1] + n2[1] * off0, h),
               P(q[0] + n2[0] * off1, q[1] + n2[1] * off1, h), P(p[0] + n[0] * off1, p[1] + n[1] * off1, h)])


HW = TW_W / 2
ribbon("Asphalt aggregate", -HW, HW, .014)
for side in (-1, 1):  # white edge lines
    ribbon("Runway paint", side * (HW - .3), side * (HW - .18), .018)
for o in (-.13, .05):  # 雙黃線: the double yellow centre line
    ribbon("Road yellow", o, o + .08, .018)
# Kerbs: red and white on the outside of every bend, plain concrete along the straights.
for i in range(NL):
    (p, _, n), (q, _, n2) = frame_at(i), frame_at(i + 1)
    b = bend(i)
    for side in (-1, 1):
        outer = abs(b) > .09 and (side == -1) == (b > 0)
        if not outer and abs(b) > .09 and 5 / abs(b) < HW + 1.2:
            continue  # too tight inside a hairpin: the kerb would fold over itself
        m = ("Kerb red" if (i // 1) % 2 else "Runway paint") if outer else "Quay stone"
        a0, a1 = side * HW, side * (HW + .32)
        prism(m, [(p[0] + n[0] * a0, p[1] + n[1] * a0), (q[0] + n2[0] * a0, q[1] + n2[1] * a0),
                  (q[0] + n2[0] * a1, q[1] + n2[1] * a1), (p[0] + n[0] * a1, p[1] + n[1] * a1)], 0, .07 if outer else .1)
# Start line: a chequered band across both lanes.
S0 = TRACK["start"] * 12
(sp, (stx, stz), (snx, snz)) = frame_at(S0)
for row in range(2):
    for k in range(int(TW_W / .4)):
        if (row + k) % 2:
            continue
        a = -HW + k * .4
        f0, f1 = row * .4 - .4, row * .4
        up("Runway paint", [P(sp[0] + snx * a + stx * f0, sp[1] + snz * a + stz * f0, .019),
                            P(sp[0] + snx * (a + .4) + stx * f0, sp[1] + snz * (a + .4) + stz * f0, .019),
                            P(sp[0] + snx * (a + .4) + stx * f1, sp[1] + snz * (a + .4) + stz * f1, .019),
                            P(sp[0] + snx * a + stx * f1, sp[1] + snz * a + stz * f1, .019)])
# Start posts on both kerbs, each with a sign board facing the camera's side of the island.
START_POSTS = []
for side in (-1, 1):
    x, z = sp[0] + snx * side * (HW + .9), sp[1] + snz * side * (HW + .9)
    G.cylinder("Painted steel", P(x, z, 1.3), .07, 2.6, segs=8)
    block("Vermilion lacquer", x - .55, x + .55, z - .04, z + .04, 1.9, 2.75)
    START_POSTS.append((x, z))
    COLLIDE["circles"].append([round(x, 2), round(z, 2), .15])
# Convex road mirrors (反光鏡) on orange poles outside the two hairpins, as on every Taiwan back road.
MIRRORS = []
for i in sorted(range(NL), key=lambda i: -abs(bend(i))):
    if any(abs(i - j) < 30 or abs(i - j) > NL - 30 for j in MIRRORS):
        continue
    MIRRORS.append(i)
    if len(MIRRORS) == 2:
        break
for i in MIRRORS:
    p, (tx, tz), n = frame_at(i)
    side = -1 if bend(i) > 0 else 1
    x, z = p[0] + n[0] * side * (HW + 1.1), p[1] + n[1] * side * (HW + 1.1)
    G.cylinder("Mirror orange", P(x, z, 1.25), .05, 2.5, segs=8)
    c = Vector(P(x, z, 2.55))
    look = Vector(P(p[0] - x, p[1] - z, 0)).normalized()
    G.cylinder("Mirror orange", tuple(c), .36, .06, axis="X" if abs(look.x) > abs(look.y) else "Y", segs=14)
    G.cylinder("Brushed aluminium", tuple(c + look * .04), .3, .04, axis="X" if abs(look.x) > abs(look.y) else "Y", segs=14)
    COLLIDE["circles"].append([round(x, 2), round(z, 2), .12])
G.flush("Track", GROUPS["tw"])


# ---------- trees ----------
def betel(x, z, s):
    h = 5.2 * s
    G.cylinder("Palm trunk", P(x, z, h / 2), .09, h, segs=6, r2=.07)
    for k in range(6):
        a = k * math.pi / 3 + s
        G.rod("Palm leaf", P(x, z, h), P(x + math.cos(a) * 1.1, z + math.sin(a) * 1.1, h - .5), .06)
    G.blob("Palm leaf", P(x, z, h + .1), (.35, .35, .45), seed=int(x * 7))


def palm(x, z, s):
    h = 4.2 * s
    G.rod("Palm trunk", P(x, z, 0), P(x + .5, z, h), .15)
    for k in range(7):
        a = k * 2 * math.pi / 7
        G.rod("Palm leaf", P(x + .5, z, h), P(x + .5 + math.cos(a) * 1.7, z + math.sin(a) * 1.7, h - .7), .09)
    G.blob("Palm leaf", P(x + .5, z, h + .1), (.45, .45, .35), seed=int(z * 7))


def banana(x, z, s):
    G.cylinder("Palm trunk", P(x, z, .8 * s), .16, 1.6 * s, segs=6, r2=.12)
    for k in range(5):
        a = k * 2 * math.pi / 5 + s
        G.rod("Banana leaf", P(x, z, 1.5 * s), P(x + math.cos(a) * 1.3, z + math.sin(a) * 1.3, 2.3 * s), .17)


def crown_tree(x, z, s, trunk, leaf, crown):
    h = 2.2 * s
    G.cylinder(trunk, P(x, z, h / 2), .14 * s, h, segs=6, r2=.1 * s)
    cw, ch = crown
    G.blob(leaf, P(x, z, h + ch * .6), (cw * s, cw * s, ch * s), seed=int(x * 13 + z))
    G.blob(leaf, P(x + .6 * s, z - .3 * s, h + ch * .3), (cw * .7 * s, cw * .7 * s, ch * .7 * s), seed=int(x * 5 - z))


def luan(x, z, s):
    """台灣欒樹 in autumn: a green crown topped with yellow flowers and salmon-pink seed capsules."""
    h = 2.4 * s
    G.cylinder("Oiled cypress", P(x, z, h / 2), .14 * s, h, segs=6, r2=.1 * s)
    G.blob("Golden rain leaf", P(x, z, h + .7 * s), (1.5 * s, 1.5 * s, 1.0 * s), seed=int(x * 13 + z))
    rnd = random.Random(int(x * 31 + z * 17))
    for k in range(11):  # flower and capsule clusters sitting on the crown's upper surface
        a, r = rnd.uniform(0, 2 * math.pi), rnd.uniform(0, 1.15) * s
        m = "Golden rain bloom" if k % 3 else "Golden rain capsule"
        top = h + .7 * s + 1.0 * s * math.sqrt(max(0, 1 - (r / (1.5 * s)) ** 2))
        G.blob(m, P(x + math.cos(a) * r, z + math.sin(a) * r, top - .05 * s),
               (.55 * s, .55 * s, .28 * s), seed=k + int(x))


# Trees stand a quarter lower than first built: the tall crowns hid the rider and the name letters.
LOW = .75
# Where the camera looks at the start and the HENRY TSAI letters (it sits south-east of the bike), only
# knee-high bushes grow: the trees drawn there become shrubs, so every other tree keeps its place.
CLEAR = {"tw": [(-50, -16, 7, 27)], "au": []}


def shrub(x, z, s, azalea=False):
    """A low bush, knee to waist high: small clumps at different heights. In Taiwan, half are 杜鵑
    (azaleas) that flower in March and April (TREES in src/season.js)."""
    rnd = random.Random(int(x * 17 + z * 29))
    tops = []
    for k in range(5):
        a, r, w = rnd.uniform(0, 2 * math.pi), rnd.uniform(.1, .55) * s, rnd.uniform(.26, .4) * s
        c = (x + math.cos(a) * r, z + math.sin(a) * r, w * rnd.uniform(.7, 1.5))
        G.blob("Shrub leaf", P(*c), (w, w, w * .8), seed=k + int(x * 3))
        tops.append((c[0], c[1], c[2] + w * .7))
    if azalea and rnd.random() < .5:
        for k, (tx, tz, th) in enumerate(tops):
            speck("Azalea bloom", P(tx, tz, th), (.16 * s, .16 * s, .08 * s), seed=k)


PERCHES = []  # [x, z, top, kind]: where birds can land (src/birds.js)


def grow(fn, x, z, *a, **k):
    """Build a tree or bush and record its top, measured from the vertices it added, as a perch."""
    before = {m: len(b.verts) for m, b in G.meshes.items()}
    fn(x, z, *a, **k)
    top = 0
    for m, b in G.meshes.items():
        b.verts.ensure_lookup_table()
        for i in range(before.get(m, 0), len(b.verts)):
            top = max(top, b.verts[i].co.z)
    PERCHES.append([round(x, 2), round(z, 2), round(top, 2), fn.__name__])


def plant(island, key, kinds, n, seed, avoid):
    rnd = random.Random(seed)
    land = island["land"]
    polys = [land] + ([island["bank"]] if "bank" in island else [])
    xs_ = [p[0] for poly in polys for p in poly]
    zs_ = [p[1] for poly in polys for p in poly]
    placed = []
    tries = 0
    while len(placed) < n and tries < n * 80:
        tries += 1
        x, z = rnd.uniform(min(xs_), max(xs_)), rnd.uniform(min(zs_), max(zs_))
        poly = next((p for p in polys if inside(p, x, z)), None)
        if not poly or edge_dist(poly, x, z) < 2.4 or avoid(x, z):
            continue
        rects = island["roads"] + island["blocks"] + island.get("paved", []) + [island["runway"]["apron"]]
        rw = island["runway"]
        if any(in_rect(r, x, z, 1.4) for r in rects) or in_rect((rw["x0"] - 4, rw["x1"] + 4, rw["z"] - 8, rw["z"] + 16), x, z):  # keep the gate in view
            continue
        if any(math.hypot(x - a, z - b) < 2.0 for a, b in placed) or any(math.hypot(x - l[0], z - l[2]) < 2.2 for l in LAMPS):
            continue
        placed.append((x, z))
        kind = rnd.choices([k[0] for k in kinds], [k[1] for k in kinds])[0]
        s = rnd.uniform(.85, 1.2)
        if any(in_rect(r, x, z) for r in CLEAR[key]):
            grow(shrub, x, z, s, azalea=key == "tw")
            COLLIDE["circles"].append([round(x, 2), round(z, 2), .3])
            continue
        grow(kind, x, z, s * LOW)
        COLLIDE["circles"].append([round(x, 2), round(z, 2), .35])
    G.flush("Trees", GROUPS[key])


def tw_avoid(x, z):
    # Keep the camera's side of the street clear: the view looks over it at the shops; the west end
    # (harbour, night market, temple and project plaza) stays open too.
    return z < 15 or (x < -44 and z < 34) or in_rect((-46, -30, 7, 12), x, z) or track_dist(x, z) < HW + 2.4 \
        or mountain_h(x, z) > .2


def au_avoid(x, z):
    return z < 107 or (z < 136 and x < 150) or z > 181 or in_rect((48, 78, 105, 123.5), x, z) \
        or in_rect((27, 150, 114, 123), x, z) or in_rect((115, 137, 137, 153), x, z) \
        or any(in_rect((hx - 1, hx + 5.5, hz - 1, hz + 6.4), x, z) for hx, hz in
               [(31, 125), (38.5, 125.5), (31.5, 133), (39, 134), (34, 142), (41.5, 143.5)])


def speck(m, c, size, seed=0):
    """A small flower cluster: an octahedron (8 faces, against a blob's 20), turned a little by seed."""
    a = seed * 1.7
    ax, ay = (math.cos(a) * size[0], math.sin(a) * size[0]), (-math.sin(a) * size[1], math.cos(a) * size[1])
    x0, y0, z0 = c
    pts = [(x0 + ax[0], y0 + ax[1], z0), (x0 + ay[0], y0 + ay[1], z0), (x0 - ax[0], y0 - ax[1], z0), (x0 - ay[0], y0 - ay[1], z0)]
    top, bot = (x0, y0, z0 + size[2]), (x0, y0, z0 - size[2])
    for i in range(4):
        G.face(m, [pts[i], pts[(i + 1) % 4], top])
        G.face(m, [pts[(i + 1) % 4], pts[i], bot])


def branches(x, z, h0, h1, reach, n, r, seed, m="Bare branch"):
    """Bare limbs inside a crown: they show when the leaves are off."""
    for k in range(n):
        a = k * 2 * math.pi / n + seed
        G.rod(m, P(x, z, h0), P(x + math.cos(a) * reach, z + math.sin(a) * reach, h1), r)


def jacaranda(x, z, s):
    """Brisbane's jacaranda: yellowing and bare in late winter, purple in October and November."""
    crown_tree(x, z, s, "Oiled cypress", "Jacaranda crown", (1.5, 1.0))
    branches(x, z, 1.7 * s, 3.0 * s, 1.1 * s, 4, .05 * s, x)


def kapok(x, z, s):
    """木棉: a tall straight trunk with tiers of level branches; red flowers on bare wood in spring."""
    h = 4.4 * s
    G.cylinder("Bare branch", P(x, z, h / 2), .16 * s, h, segs=6, r2=.09 * s)
    rnd = random.Random(int(x * 29 + z * 11))
    for tier, (hh, ln) in enumerate([(.6, 1.25), (.88, .8)]):
        for k in range(3):
            a = k * 2 * math.pi / 3 + tier * .9 + rnd.uniform(-.3, .3)
            tx, tz, th = x + math.cos(a) * ln * s, z + math.sin(a) * ln * s, h * hh + .25 * s
            G.rod("Bare branch", P(x, z, h * hh), P(tx, tz, th), .05 * s)
            G.blob("Kapok leaf", P(tx, tz, th + .12 * s), (.5 * s, .5 * s, .3 * s), seed=tier * 3 + k)
            speck("Kapok bloom", P(tx, tz, th + .14 * s), (.38 * s, .38 * s, .22 * s), seed=tier * 3 + k)
    G.blob("Kapok leaf", P(x, z, h + .2 * s), (.5 * s, .5 * s, .35 * s), seed=20)
    speck("Kapok bloom", P(x, z, h + .2 * s), (.4 * s, .4 * s, .25 * s), seed=7)


def cherry(x, z, s):
    """山櫻花: a small spreading tree, deep pink before the leaves in late winter."""
    h = 1.5 * s
    G.cylinder("Bare branch", P(x, z, h / 2), .1 * s, h, segs=6, r2=.07 * s)
    branches(x, z, h, h + .7 * s, .9 * s, 4, .045 * s, s)
    for dx, dz, dh, r in [(0, 0, .75, .9), (.6, -.3, .5, .7), (-.5, .4, .55, .7)]:
        c = P(x + dx * s, z + dz * s, h + dh * s)
        G.blob("Cherry leaf", c, (r * s, r * s, .6 * r * s), seed=int(x * 3 + r * 10))
        G.blob("Cherry bloom", c, (r * 1.06 * s, r * 1.06 * s, .64 * r * s), seed=int(x * 3 + r * 10))


def flame(x, z, s, leaf="Flame leaf", bloom="Flame bloom"):
    """鳳凰木 / poinciana: a wide flat umbrella, scarlet across the top in early summer."""
    h = 2.0 * s
    G.cylinder("Bare branch", P(x, z, h / 2), .15 * s, h, segs=6, r2=.1 * s)
    branches(x, z, h * .7, h + .4 * s, 1.4 * s, 4, .06 * s, x)
    G.blob(leaf, P(x, z, h + .55 * s), (2.1 * s, 2.1 * s, .5 * s), seed=int(x * 13 + z))
    rnd = random.Random(int(x * 17 + z * 23))
    for k in range(6):
        a, r = k * math.pi / 3 + rnd.uniform(-.3, .3), (.5 + .9 * (k % 2)) * s
        top = h + .55 * s + .5 * s * math.sqrt(max(0, 1 - (r / (2.1 * s)) ** 2))
        speck(bloom, P(x + math.cos(a) * r, z + math.sin(a) * r, top), (.75 * s, .75 * s, .2 * s), seed=k)
    speck(bloom, P(x, z, h + 1.05 * s), (.7 * s, .7 * s, .2 * s), seed=9)


def poinciana(x, z, s):
    flame(x, z, s, "Poinciana leaf", "Poinciana bloom")


def tung(x, z, s):
    """油桐: a rounded crown dusted white in April and May, with fallen petals like snow beneath."""
    h = 2.0 * s
    G.cylinder("Bare branch", P(x, z, h / 2), .13 * s, h, segs=6, r2=.09 * s)
    G.blob("Tung leaf", P(x, z, h + .8 * s), (1.3 * s, 1.3 * s, 1.0 * s), seed=int(x * 13 + z))
    rnd = random.Random(int(x * 7 + z * 19))
    for k in range(6):
        a, r = rnd.uniform(0, 2 * math.pi), rnd.uniform(0, 1.0) * s
        top = h + .8 * s + 1.0 * s * math.sqrt(max(0, 1 - (r / (1.3 * s)) ** 2))
        speck("Tung bloom", P(x + math.cos(a) * r, z + math.sin(a) * r, top), (.5 * s, .5 * s, .22 * s), seed=k)
    G.cylinder("Tung petals", P(x, z, .03), 1.5 * s, .02, segs=10)


def sweetgum(x, z, s):
    """楓香: a tall oval crown, red and orange in early winter, then bare."""
    h = 1.8 * s
    G.cylinder("Bare branch", P(x, z, h), .12 * s, h * 2, segs=6, r2=.05 * s)
    branches(x, z, h * .8, h + 1.3 * s, .8 * s, 3, .045 * s, z)
    G.blob("Sweetgum leaf", P(x, z, h + .8 * s), (1.0 * s, 1.0 * s, 1.0 * s), seed=int(x * 13 + z))
    G.blob("Sweetgum leaf", P(x, z, h + 1.8 * s), (.7 * s, .7 * s, .8 * s), seed=int(x * 5 - z))


def frangipani(x, z, s):
    """Frangipani: a stubby candelabra; leaves only at the tips, and none in winter."""
    h = 1.2 * s
    G.cylinder("Frangipani bark", P(x, z, h / 2), .14 * s, h, segs=6, r2=.11 * s)
    for k in range(4):
        a = k * math.pi / 2 + .4 + s
        mx, mz = x + math.cos(a) * .5 * s, z + math.sin(a) * .5 * s
        tx, tz = x + math.cos(a) * .9 * s, z + math.sin(a) * .9 * s
        G.rod("Frangipani bark", P(x, z, h), P(mx, mz, h + .5 * s), .08 * s)
        G.rod("Frangipani bark", P(mx, mz, h + .5 * s), P(tx, tz, h + 1.1 * s), .07 * s)
        G.blob("Frangipani leaf", P(tx, tz, h + 1.2 * s), (.4 * s, .4 * s, .2 * s), seed=k)
        speck("Frangipani bloom", P(tx, tz, h + 1.36 * s), (.24 * s, .24 * s, .12 * s), seed=k)


def bottlebrush(x, z, s):
    """Bottlebrush: a small weeping tree hung with red spikes in spring."""
    h = 1.4 * s
    G.cylinder("Bare branch", P(x, z, h / 2), .1 * s, h, segs=6, r2=.07 * s)
    G.blob("Bottlebrush leaf", P(x, z, h + .5 * s), (1.0 * s, 1.0 * s, .8 * s), seed=int(x * 13 + z))
    rnd = random.Random(int(x * 11 + z * 5))
    for k in range(7):
        a, hh = k * 2 * math.pi / 7 + rnd.uniform(-.2, .2), h + .5 * s + rnd.uniform(-.25, .35) * s
        px, pz = x + math.cos(a) * .95 * s, z + math.sin(a) * .95 * s
        G.rod("Bottlebrush bloom", P(px, pz, hh), P(px + math.cos(a) * .12 * s, pz + math.sin(a) * .12 * s, hh - .35 * s), .07 * s)


def wattle(x, z, s):
    """Golden wattle: a small bushy tree covered in yellow in late winter."""
    h = 1.0 * s
    G.cylinder("Bare branch", P(x, z, h / 2), .09 * s, h, segs=6, r2=.06 * s)
    G.blob("Wattle leaf", P(x, z, h + .6 * s), (1.1 * s, 1.1 * s, .8 * s), seed=int(x * 13 + z))
    G.blob("Wattle leaf", P(x + .5 * s, z - .3 * s, h + .4 * s), (.7 * s, .7 * s, .55 * s), seed=int(x * 5 - z))
    rnd = random.Random(int(x * 3 + z * 13))
    for k in range(6):
        a, r = rnd.uniform(0, 2 * math.pi), rnd.uniform(.2, .95) * s
        top = h + .6 * s + .8 * s * math.sqrt(max(0, 1 - (r / (1.1 * s)) ** 2))
        speck("Wattle bloom", P(x + math.cos(a) * r, z + math.sin(a) * r, top), (.45 * s, .45 * s, .25 * s), seed=k)


def gum(x, z, s):
    crown_tree(x, z, s * 1.2, "Gum bark", "Gum leaf", (1.1, 1.3))


def banyan(x, z, s):
    crown_tree(x, z, s, "Palm trunk", "Banyan leaf", (2.0, 1.2))


# 欒樹 line both sides of the track, a few metres back so the camera keeps the road in view.
_rows = []
for i in range(0, NL, 7):
    p, _, n = frame_at(i)
    for side in (-1, 1):
        if (i // 7 + (side > 0)) % 2:
            continue
        x, z = p[0] + n[0] * side * (HW + 2.3), p[1] + n[1] * side * (HW + 2.3)
        if track_dist(x, z) < HW + 1.9 or edge_dist(TW["land"], x, z) < 2.2 or mountain_h(x, z) > .2 \
                or any(rect_dist(r, x, z) < 2.5 for r in TW["flat"]) or in_rect((-50, 4, 26, 37), x, z) \
                or any(math.hypot(x - a, z - b) < 4 for a, b in _rows + START_POSTS):
            continue
        _rows.append((x, z))
        if any(in_rect(r, x, z) for r in CLEAR["tw"]):
            grow(shrub, x, z, 1, azalea=True)
        else:
            grow(luan, x, z, random.Random(i).uniform(.85, 1.1) * LOW)
        COLLIDE["circles"].append([round(x, 2), round(z, 2), .3])
# Taiwan: 木棉, 山櫻花, 鳳凰木, 油桐 and 楓香 join the betel, banana, banyan and 欒樹; Brisbane: poinciana,
# frangipani, bottlebrush and wattle join the jacaranda, gum and palms. plant() draws the same random
# numbers whatever the mix, so the trees stand where they always did.
plant(TW, "tw", [(betel, 2), (banana, 2), (banyan, 2), (luan, 2), (kapok, 1), (cherry, 2), (flame, 1), (tung, 2), (sweetgum, 1)], 150, 3, tw_avoid)
plant(AU, "au", [(jacaranda, 3), (gum, 3), (palm, 1), (poinciana, 1), (frangipani, 1), (bottlebrush, 1), (wattle, 1)], 150, 5, au_avoid)
# Jacarandas behind the CBD and along the river walk, palms by the big wheel.
for x in range(60, 96, 5):
    grow(jacaranda, x + 1.2, 107.4, .9 * LOW)
    COLLIDE["circles"].append([x + 1.2, 107.4, .3])
for k, x in enumerate(range(62, 132, 9)):  # where the back row of towers stood
    grow(jacaranda, x, 91 + 3 * (k % 2), LOW)
    COLLIDE["circles"].append([x, 91 + 3 * (k % 2), .3])
for x in (92.5, 103.5):
    grow(palm, x, 109, LOW)
    COLLIDE["circles"].append([x, 109, .3])
for x, z in [(116, 139), (116, 151), (136, 139), (136, 151), (126, 152.5)]:  # round the lagoon
    grow(palm, x, z, 1.05 * LOW)
    COLLIDE["circles"].append([x + .5, z, .3])
G.flush("Trees", GROUPS["au"])


# ---------- 坤鴻機車: new lettering for the market's motorbike shop ----------
FONT = bpy.data.fonts.load("/System/Library/Fonts/STHeiti Medium.ttc")


def lettering(text, size, matrix, m, parent, name):
    cu = bpy.data.curves.new(name, "FONT")
    cu.body, cu.font, cu.size, cu.resolution_u = text, FONT, size, 3
    cu.align_x, cu.align_y, cu.extrude = "CENTER", "CENTER", .004
    tmp = bpy.data.objects.new(name, cu)
    bpy.context.scene.collection.objects.link(tmp)
    bpy.context.view_layer.update()
    me = bpy.data.meshes.new_from_object(tmp.evaluated_get(bpy.context.evaluated_depsgraph_get()))
    bpy.data.objects.remove(tmp)
    me.transform(matrix)
    me.materials.append(M[m])
    ob = bpy.data.objects.new(name, me)
    bpy.context.scene.collection.objects.link(ob)
    ob.parent = parent


# Front signboard: faces the street (-Y) in the old sign's place.
front = Matrix.Translation((5.065, 1.448, 3.175)) @ Matrix.Rotation(math.pi / 2, 4, "X")
lettering("坤鴻機車", .5, front, "Cotton canvas", GROUPS["tw"], "Kunhong sign")
# Gable: one character per tile down the shop's east wall, facing +X.
gable = Matrix(((0, 0, 1, 0), (1, 0, 0, 0), (0, 1, 0, 0), (0, 0, 0, 1)))
for ch, z in zip("坤鴻機車", (3.87, 3.265, 2.655, 2.043)):
    lettering(ch, .48, Matrix.Translation((7.578, 3.4, z)) @ gable, "Aged ivory", GROUPS["tw"], "Kunhong gable")


# 慢 painted on the road before each hairpin, upright for the rider coming into it; 起點 on the start boards.
for i in MIRRORS:
    for d in (1, -1):  # both directions of travel
        j = i - d * 9
        p, (tx, tz), _ = frame_at(j)
        tx, tz = tx * d, tz * d
        rot = Matrix.Rotation(math.atan2(-tx, -tz), 4, "Z")  # glyph top (+Y) along travel, in Blender (x, -z)
        off = -d * HW / 2  # in the lane heading into the bend (traffic keeps right)
        _, _, n = frame_at(j)
        lettering("慢", 1.3, Matrix.Translation(P(p[0] + n[0] * off, p[1] + n[1] * off, .02)) @ rot,
                  "Runway paint", GROUPS["tw"], "Track slow")
for x, z in START_POSTS:
    lettering("起點", .36, Matrix.Translation(P(x, z + .05, 2.32)) @ Matrix.Rotation(math.pi / 2, 4, "X"),
              "Letter cream", GROUPS["tw"], "Track start")


# ---------- HENRY TSAI: big name letters by the start; the ride makes each one knockable ----------
LETTERS = empty("Name letters", ROOT)
LT = WORLD["letters"]
cu = bpy.data.curves.new("Name", "FONT")
cu.body, cu.font, cu.size, cu.resolution_u = LT["text"], bpy.data.fonts.load("/System/Library/Fonts/Supplemental/Arial Black.ttf"), 2.0, 4
cu.align_x, cu.align_y, cu.extrude, cu.space_character = "CENTER", "BOTTOM_BASELINE", .17, 1.2
cu.bevel_depth, cu.bevel_resolution = .035, 1
tmp = bpy.data.objects.new("Name", cu)
bpy.context.scene.collection.objects.link(tmp)
bpy.context.view_layer.update()
me = bpy.data.meshes.new_from_object(tmp.evaluated_get(bpy.context.evaluated_depsgraph_get()))
bpy.data.objects.remove(tmp)
me.transform(Matrix.Translation((LT["x"], -LT["z"], .035)) @ Matrix.Rotation(math.pi / 2, 4, "X"))
b = bmesh.new()
b.from_mesh(me)
bmesh.ops.remove_doubles(b, verts=b.verts, dist=1e-4)
b.faces.ensure_lookup_table()
b.faces.index_update()
seen, parts = set(), []
for f in b.faces:  # connected pieces, then pieces that overlap in x make one letter
    if f.index in seen:
        continue
    stack, part = [f], []
    seen.add(f.index)
    while stack:
        g = stack.pop()
        part.append(g.index)
        for e in g.edges:
            for h in e.link_faces:
                if h.index not in seen:
                    seen.add(h.index)
                    stack.append(h)
    xs_ = [v.co.x for i in part for v in b.faces[i].verts]
    parts.append([min(xs_), max(xs_), set(part)])
parts.sort(key=lambda p: p[0])
letters = []
for p in parts:
    if letters and p[0] < letters[-1][1] - .2:
        letters[-1][1] = max(letters[-1][1], p[1])
        letters[-1][2] |= p[2]
    else:
        letters.append(p)
for k, (_, _, ids) in enumerate(letters):
    b2 = b.copy()
    b2.faces.ensure_lookup_table()
    bmesh.ops.delete(b2, geom=[f for i, f in enumerate(b2.faces) if i not in ids], context="FACES")
    m2 = bpy.data.meshes.new(f"Letter {k}")
    b2.to_mesh(m2)
    b2.free()
    m2.materials.append(M["Letter cream" if k < 5 else "Vermilion lacquer"])
    ob = bpy.data.objects.new(f"Letter {k}", m2)
    bpy.context.scene.collection.objects.link(ob)
    ob.parent = LETTERS
b.free()
bpy.data.meshes.remove(me)
print("LETTERS", len(letters))


# ---------- airliner (nose +X, origin on the ground under the wing) and boarding stairs ----------
PLANE = empty("Airliner", ROOT)


def lb(m, x0, x1, y0, y1, z0, z1):
    G.box(m, x0, x1, y0, y1, z0, z1)


def plate(m, pts, y0, y1):
    """Prism in the XZ plane (fin) or XY plane (wings), from 2-D outline and thickness."""
    lo = [Vector(p) + Vector((0, y0, 0)) for p in pts]
    hi = [Vector(p) + Vector((0, y1, 0)) for p in pts]
    solid(m, [lo, hi] + [[lo[i], lo[(i + 1) % 4], hi[(i + 1) % 4], hi[i]] for i in range(4)])


def wing_plate(m, pts, z0, z1):
    lo = [Vector((x, y, z0)) for x, y in pts]
    hi = [Vector((x, y, z1)) for x, y in pts]
    solid(m, [lo, hi] + [[lo[i], lo[(i + 1) % 4], hi[(i + 1) % 4], hi[i]] for i in range(4)])


FZ, FR = 1.95, 1.0
G.cylinder("Airliner white", (0, 0, FZ), FR, 11, axis="X", segs=16)
G.cylinder("Airliner white", (6.4, 0, FZ - .1), FR, 1.8, axis="X", segs=16, r2=.18)
G.cylinder("Airliner white", (-6.5, 0, FZ + .35), .28, 2.0, axis="X", segs=16, r2=FR)
G.cylinder("Livery blue", (0, 0, FZ - .55), FR * .62, 9, axis="X", segs=16)  # belly
for side in (-1, 1):
    lb("Livery red", -5.6, 5.6, side * FR - .01, side * FR + .01, FZ - .2, FZ - .08)
    x = -4.6
    while x < 4.8:
        lb("Dark enamel", x, x + .2, side * FR - .015, side * FR + .015, FZ + .12, FZ + .3)
        x += .55
lb("Dark enamel", 5.85, 6.45, -.52, .52, FZ + .3, FZ + .46)  # flight-deck windows
lb("Livery red", 4.0, 4.55, FR - .02, FR + .02, FZ - .55, FZ + .4)  # door (camera side when parked)
wing_plate("Airliner white", [(1.8, .8), (-.9, .8), (-3.3, 7.4), (-2.3, 7.4)], 1.2, 1.36)
wing_plate("Airliner white", [(-.9, -.8), (1.8, -.8), (-2.3, -7.4), (-3.3, -7.4)], 1.2, 1.36)
wing_plate("Airliner white", [(-5.7, .3), (-6.9, .3), (-7.9, 3.2), (-7.3, 3.2)], FZ + .45, FZ + .55)
wing_plate("Airliner white", [(-6.9, -.3), (-5.7, -.3), (-7.3, -3.2), (-7.9, -3.2)], FZ + .45, FZ + .55)
plate("Livery red", [(-5.0, 0, FZ + .7), (-7.6, 0, FZ + .7), (-8.2, 0, FZ + 3.6), (-7.0, 0, FZ + 3.6)], -.08, .08)
plate("Livery blue", [(-6.3, 0, FZ + 1.9), (-7.65, 0, FZ + 1.9), (-7.85, 0, FZ + 2.5), (-6.7, 0, FZ + 2.5)], -.09, .09)
for side in (-1, 1):
    G.cylinder("Brushed aluminium", (.7, side * 3.3, .82), .42, 2.0, axis="X", segs=14)
    G.cylinder("Dark enamel", (1.72, side * 3.3, .82), .34, .06, axis="X", segs=14)
    lb("Airliner white", -.2, 1.1, side * 3.3 - .05, side * 3.3 + .05, 1.0, 1.25)
G.flush("Airliner", PLANE)
# The gear is its own object so the ride can fold it into the belly after take-off.
GEAR = empty("Airliner gear", PLANE)
for side in (-1, 1):
    for dx in (-.55, -.05):  # main gear
        G.cylinder("Tyre rubber", (dx, side * 1.55, .28), .28, .22, axis="Y", segs=12)
    G.rod("Satin nickel", (-.3, side * 1.55, .28), (-.3, side * 1.2, 1.2), .05)
G.cylinder("Tyre rubber", (5.2, 0, .2), .2, .18, axis="Y", segs=10)
G.rod("Satin nickel", (5.2, 0, .2), (5.2, 0, 1.1), .045)
G.flush("Gear", GEAR)

STAIRS = empty("Airliner stairs", PLANE)
SX = 4.27
lb("Painted steel", SX - .55, SX + .55, FR + 2.0, FR + 3.4, .2, .7)  # truck
for wy in (FR + 2.2, FR + 3.2):
    for wx in (SX - .55, SX + .55):
        G.cylinder("Tyre rubber", (wx, wy, .2), .2, .12, axis="X", segs=10)
steps = 8
for k in range(steps):
    y0 = FR + .15 + k * .32
    zt = (FZ - .55) * (1 - k / steps)
    lb("Brushed aluminium", SX - .42, SX + .42, y0, y0 + .34, zt - .05, zt)
for side in (-1, 1):
    G.rod("Painted steel", (SX + side * .45, FR + .15, FZ - .55), (SX + side * .45, FR + .15 + steps * .32, .05), .03)
    G.rod("Satin nickel", (SX + side * .45, FR + .15, FZ + .35), (SX + side * .45, FR + .15 + steps * .32, .9), .02)
G.flush("Stairs", STAIRS)
ROOT["airliner"] = json.dumps({
    "door": [SX, -(FR + .15 + steps * .32 + .9)],  # boarding spot in three local [x, z]
    "rects": [[-8.2, 7.3, -1.05, 1.05], [-3.4, 1.9, -7.5, 7.5], [SX - .6, SX + .6, -(FR + 3.5), -FR]],
})


# ---------- clouds, shown during the flight ----------
CLOUDS = empty("Clouds", ROOT)
rnd = random.Random(21)
for k in range(30):
    t = k / 29
    cx, cz = -70 + 150 * t + rnd.uniform(-25, 25), 20 + 120 * t + rnd.uniform(-30, 30)
    ch = rnd.uniform(8, 12)
    for j in range(rnd.randint(2, 4)):
        G.blob("Cloud", P(cx + rnd.uniform(-2, 2), cz + rnd.uniform(-1.5, 1.5), ch + rnd.uniform(-.3, .5)),
               (rnd.uniform(1.6, 3.0), rnd.uniform(1.2, 2.2), rnd.uniform(.6, 1.0)), seed=k * 10 + j)
G.flush("Clouds", CLOUDS)

ROOT["colliders"] = json.dumps(COLLIDE)
ROOT["lamps"] = json.dumps(LAMPS)
ROOT["perches"] = json.dumps(PERCHES)
export(ROOT, OUT, extras=True)
print("COLLIDERS", len(COLLIDE["rects"]), len(COLLIDE["circles"]), "LAMPS", len(LAMPS), "PERCHES", len(PERCHES))
