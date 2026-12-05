"""Build Henry's rider for the Wolf125 and export assets/rider-henry.glb.

Run from the repository root:
  blender -b --python src/blender/rider.py -- [--preview OUTPUT_DIR]

Coordinates are Wolf125-local Blender space: +X forward, +Y rider's left, +Z up.
The runtime adds the exported root to the bike, so the rider needs no offset.
"""
import math
import sys

import bmesh
import bpy
from mathutils import Vector

ARGS = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
PREVIEW = ARGS[ARGS.index("--preview") + 1] if "--preview" in ARGS else None
OUT = "assets/rider-henry.glb"

bpy.ops.wm.read_factory_settings(use_empty=True)
ROOT = bpy.data.objects.new("Rider • Henry", None)
bpy.context.scene.collection.objects.link(ROOT)


# ---------- materials ----------
def mat(name, rgb, rough=0.6, metal=0.0, image=None):
    m = bpy.data.materials.new(name)
    tree = m.node_tree
    bsdf = tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*rgb, 1)
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["Metallic"].default_value = metal
    if image:
        tex = tree.nodes.new("ShaderNodeTexImage")
        tex.image = image
        tree.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
    return m


def cactus_image(size=512):
    """Cream fabric with teal cacti, tiled so the pattern repeats on the shorts."""
    img = bpy.data.images.new("Cactus shorts • colour", size, size)
    cream, green = (0.93, 0.87, 0.70, 1), (0.16, 0.62, 0.55, 1)
    px = [cream] * (size * size)

    def rect(x0, y0, x1, y1):
        for y in range(max(0, y0), min(size, y1)):
            for x in range(max(0, x0), min(size, x1)):
                px[y * size + x] = green

    cell = 64  # 8 x 8 cacti, so they stay small on the stretched leg UVs
    for gy in range(size // cell):
        for gx in range(size // cell):
            ox = gx * cell + (cell // 2 if gy % 2 else 0)
            oy = gy * cell
            cx = ox % size + cell // 2
            rect(cx - 4, oy + 14, cx + 4, oy + 52)          # trunk
            rect(cx - 14, oy + 26, cx - 4, oy + 31)          # left arm
            rect(cx - 14, oy + 26, cx - 9, oy + 42)
            rect(cx + 4, oy + 32, cx + 13, oy + 37)          # right arm
            rect(cx + 8, oy + 32, cx + 13, oy + 46)
    img.pixels[:] = [c for p in px for c in p]
    img.pack()
    return img


SKIN = mat("Henry skin", (0.70, 0.42, 0.27), 0.55)
HAIR = mat("Henry hair", (0.014, 0.013, 0.015), 0.72)
TANK = mat("Black tank", (0.018, 0.018, 0.02), 0.8)
SHORTS = mat("Cactus shorts", (1, 1, 1), 0.85, image=cactus_image())
SOCK = mat("White socks", (0.86, 0.86, 0.84), 0.9)
SHOE = mat("Trail shoes", (0.06, 0.065, 0.07), 0.7)
SOLE = mat("Shoe sole", (0.22, 0.23, 0.24), 0.8)
FRAME = mat("Round frame", (0.01, 0.01, 0.012), 0.3)
SILVER = mat("Engraved silver", (0.8, 0.8, 0.78), 0.25, metal=1.0)
EYE = mat("Eye", (0.02, 0.015, 0.012), 0.3)
LIP = mat("Smile", (0.32, 0.11, 0.09), 0.6)
STRAP = mat("Sling strap", (0.025, 0.025, 0.03), 0.7)


# ---------- geometry helpers ----------
def finish(ob, material, name):
    ob.name = name
    ob.data.materials.append(material)
    for poly in ob.data.polygons:
        poly.use_smooth = True
    ob.parent = ROOT
    return ob


def blob(name, material, at, scale, rot=(0, 0, 0), segs=24, rings=12):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=segs, ring_count=rings, radius=1, location=at, rotation=rot)
    ob = bpy.context.object
    ob.scale = scale
    return finish(ob, material, name)


def limb(name, material, a, b, r, r2=None, segs=16):
    """Capsule from a to b; r2 tapers the b end."""
    a, b = Vector(a), Vector(b)
    r2 = r if r2 is None else r2
    length = (b - a).length
    mesh = bpy.data.meshes.new(name)
    bm = bmesh.new()
    bm.loops.layers.uv.new()  # create_uvsphere only fills UVs into an existing layer
    bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=10, radius=1, calc_uvs=True)
    for v in bm.verts:
        top = v.co.z > 0
        rad = r2 if top else r
        v.co.x *= rad
        v.co.y *= rad
        v.co.z = v.co.z * rad + (length if top else 0)
    bm.to_mesh(mesh)
    bm.free()
    ob = bpy.data.objects.new(name, mesh)
    bpy.context.scene.collection.objects.link(ob)
    ob.location = a
    ob.rotation_mode = "QUATERNION"
    ob.rotation_quaternion = Vector((0, 0, 1)).rotation_difference((b - a).normalized())
    return finish(ob, material, name)


def ring(name, material, at, major, minor, rot):
    bpy.ops.mesh.primitive_torus_add(major_segments=28, minor_segments=8, major_radius=major,
                                     minor_radius=minor, location=at, rotation=rot)
    return finish(bpy.context.object, material, name)


def mirrored(fn, name, material, *pts, **kw):
    """Build a part on the rider's right (-Y) and its mirror on the left (+Y)."""
    def flip(p):
        return (p[0], -p[1], p[2]) if isinstance(p, tuple) and len(p) == 3 else p
    fn(name + " R", material, *pts, **kw)
    fn(name + " L", material, *[flip(p) for p in pts], **kw)


# ---------- body ----------
HEAD = Vector((-0.24, 0.0, 1.76))

# Head: round face with a broad jaw.
head = blob("Head", SKIN, HEAD, (0.175, 0.19, 0.19), segs=32, rings=16)
for v in head.data.vertices:
    if v.co.z < -0.1:
        v.co.y *= 1.0 + (-v.co.z - 0.1) * 0.35
        v.co.x *= 1.0 + (-v.co.z - 0.1) * 0.15
blob("Neck", SKIN, (-0.27, 0, 1.585), (0.075, 0.08, 0.06))
mirrored(blob, "Ear", SKIN, (-0.25, -0.19, 1.74), (0.03, 0.022, 0.045))
blob("Nose", SKIN, (-0.064, 0, 1.722), (0.024, 0.03, 0.024))

# Eyes, brows, smile.
mirrored(blob, "Eye", EYE, (-0.072, -0.066, 1.772), (0.008, 0.016, 0.011))
mirrored(limb, "Brow", HAIR, (-0.07, -0.035, 1.83), (-0.085, -0.105, 1.825), 0.008, 0.006)
smile = ring("Smile", LIP, (-0.066, 0, 1.69), 0.042, 0.007, (0, math.radians(90), 0))
bm = bmesh.new()
bm.from_mesh(smile.data)
# Local +X points down after the 90° turn: keep only the lower arc.
bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.x < 0.02], context="VERTS")
bm.to_mesh(smile.data)
bm.free()
smile.scale = (0.7, 1.0, 1.0)
smile.location.z += 0.03

# Glasses: round black frames, silver bridge and engraved silver temples.
mirrored(ring, "Frame", FRAME, (-0.05, -0.067, 1.772), 0.045, 0.0085, (0, math.radians(90), 0))
limb("Bridge", SILVER, (-0.05, -0.024, 1.782), (-0.05, 0.024, 1.782), 0.005)
mirrored(limb, "Temple arm", SILVER, (-0.058, -0.112, 1.778), (-0.24, -0.196, 1.762), 0.006)

# Hair: thick, lumpy black cap, a soft fringe falling to the brows, and the cowlick.
import random
random.seed(7)
cap = blob("Hair cap", HAIR, (-0.27, 0, 1.835), (0.195, 0.21, 0.17), segs=32, rings=16)
for v in cap.data.vertices:
    if v.co.z > -0.2:
        v.co *= 1.0 + random.uniform(-0.04, 0.09) * (v.co.z + 0.2)
fringe = [(0.1, -25), (0.035, -8), (-0.035, 8), (-0.1, 25), (0.155, -55), (-0.155, 55)]
for i, (y, yaw) in enumerate(fringe):
    drop = 0.0 if abs(y) < 0.12 else -0.035
    blob(f"Fringe {i}", HAIR, (-0.1, y, 1.875 + drop), (0.085, 0.05, 0.03),
         rot=(math.radians(yaw * 0.3), math.radians(55 + random.uniform(-8, 8)), math.radians(yaw)))
for i, (y, back) in enumerate([(-0.11, 0.0), (0.11, 0.0), (-0.06, -0.07), (0.06, -0.07), (0.0, -0.02)]):
    blob(f"Crown tuft {i}", HAIR, (-0.25 + back, y, 1.95), (0.08, 0.065, 0.05),
         rot=(0, math.radians(15), math.radians(i * 37)))
mirrored(blob, "Side hair", HAIR, (-0.29, -0.175, 1.79), (0.09, 0.035, 0.07))
# Cowlick: a small curled tuft at the crown that leans back, like the windblown photos.
limb("Cowlick 1", HAIR, (-0.29, 0.01, 1.96), (-0.3, 0.015, 2.04), 0.032, 0.02)
limb("Cowlick 2", HAIR, (-0.3, 0.015, 2.04), (-0.35, 0.02, 2.085), 0.02, 0.009)
limb("Cowlick 3", HAIR, (-0.27, -0.03, 1.96), (-0.31, -0.05, 2.02), 0.022, 0.008)

# Torso in a black tank top, leaning toward the bars.
lean = math.radians(18)
blob("Tank top", TANK, (-0.31, 0, 1.31), (0.15, 0.19, 0.25), rot=(0, lean, 0), segs=28, rings=14)
blob("Tank hem", TANK, (-0.36, 0, 1.11), (0.155, 0.185, 0.07))

# Bare arms reaching the grips at (0.34, ±0.31, 1.3).
mirrored(blob, "Shoulder", SKIN, (-0.26, -0.19, 1.47), (0.08, 0.08, 0.075))
mirrored(limb, "Upper arm", SKIN, (-0.26, -0.2, 1.46), (-0.08, -0.28, 1.28), 0.074, 0.056)
mirrored(limb, "Forearm", SKIN, (-0.08, -0.28, 1.28), (0.29, -0.31, 1.3), 0.05, 0.042)
mirrored(blob, "Hand", SKIN, (0.33, -0.31, 1.3), (0.055, 0.045, 0.05))

# Cactus shorts, bare knees, white crew socks, dark trail shoes on the pegs.
blob("Shorts seat", SHORTS, (-0.37, 0, 1.06), (0.16, 0.18, 0.1))
mirrored(limb, "Shorts leg", SHORTS, (-0.33, -0.11, 1.05), (-0.06, -0.19, 1.01), 0.1, 0.092)
mirrored(blob, "Knee", SKIN, (0.0, -0.205, 0.99), (0.068, 0.068, 0.068))
mirrored(limb, "Shin", SKIN, (0.0, -0.205, 0.98), (-0.06, -0.2, 0.66), 0.058, 0.05)
mirrored(limb, "Sock", SOCK, (-0.06, -0.2, 0.68), (-0.07, -0.2, 0.53), 0.056)
mirrored(blob, "Shoe", SHOE, (-0.03, -0.2, 0.5), (0.12, 0.065, 0.058))
mirrored(blob, "Sole", SOLE, (-0.03, -0.2, 0.455), (0.125, 0.068, 0.022))

# Sling bag: strap from the right shoulder across the chest to a pouch at the left hip.
limb("Sling strap upper", STRAP, (-0.2, -0.17, 1.5), (-0.135, -0.02, 1.33), 0.012)
limb("Sling strap lower", STRAP, (-0.135, -0.02, 1.33), (-0.22, 0.19, 1.14), 0.012)
limb("Sling strap back", STRAP, (-0.22, 0.19, 1.14), (-0.33, -0.19, 1.48), 0.012)
blob("Sling pouch", STRAP, (-0.29, 0.215, 1.12), (0.075, 0.045, 0.055), rot=(0.3, 0, 0))


# ---------- export ----------
bpy.ops.object.select_all(action="DESELECT")
ROOT.select_set(True)
for ob in ROOT.children_recursive:
    ob.select_set(True)
bpy.context.view_layer.objects.active = ROOT
bpy.ops.export_scene.gltf(filepath=OUT, export_format="GLB", use_selection=True,
                          export_yup=True, export_apply=True, export_animations=False)
print("EXPORTED", OUT, "objects", len(ROOT.children_recursive),
      "verts", sum(len(o.data.vertices) for o in ROOT.children_recursive if o.type == "MESH"))


# ---------- preview renders ----------
if PREVIEW:
    import os
    os.makedirs(PREVIEW, exist_ok=True)
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath="assets/two-shores.glb")
    bike = bpy.data.objects["Wolf125"]
    keep = {bike, *bike.children_recursive}
    for ob in set(bpy.data.objects) - before - keep:
        bpy.data.objects.remove(ob, do_unlink=True)
    for ob in list(bike.children_recursive):
        if ob.name.startswith("Rider •") and ob is not ROOT:
            for c in list(ob.children_recursive) + [ob]:
                bpy.data.objects.remove(c, do_unlink=True)
            break
    bike.location = (0, 0, 0)

    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.samples = 48
    scene.cycles.device = "CPU"
    scene.render.resolution_x = scene.render.resolution_y = 720
    scene.render.film_transparent = False
    world = bpy.data.worlds.new("Preview")
    scene.world = world
    world.color = (0.75, 0.66, 0.58)
    world.node_tree.nodes["Background"].inputs[0].default_value = (0.75, 0.66, 0.58, 1)
    world.node_tree.nodes["Background"].inputs[1].default_value = 0.9
    sun = bpy.data.objects.new("Sun", bpy.data.lights.new("Sun", "SUN"))
    sun.data.energy = 3.5
    sun.rotation_euler = (math.radians(50), math.radians(10), math.radians(30))
    scene.collection.objects.link(sun)

    cam = bpy.data.objects.new("Cam", bpy.data.cameras.new("Cam"))
    scene.collection.objects.link(cam)
    scene.camera = cam
    views = {
        "face": ((0.75, -0.25, 1.85), (-0.2, 0, 1.78), 50),
        "three-quarter": ((1.6, -2.2, 2.2), (-0.1, 0, 1.15), 50),
        "side": ((0, -3.2, 1.25), (0, 0, 1.1), 45),
    }
    for name, (pos, look, lens) in views.items():
        cam.location = pos
        cam.data.lens = lens
        cam.rotation_mode = "QUATERNION"
        cam.rotation_quaternion = (Vector(look) - Vector(pos)).to_track_quat("-Z", "Y")
        scene.render.filepath = os.path.join(PREVIEW, f"rider-{name}.png")
        bpy.ops.render.render(write_still=True)
        print("RENDERED", scene.render.filepath)
