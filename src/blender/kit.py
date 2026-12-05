"""Shared helpers for the Blender build scripts (dexing.py, islands.py).

Geo collects faces into one bmesh per material and flushes them into objects, so each script
exports a handful of meshes. Materials named like the street file's are placeholders: the
ride swaps them for the street's own materials by name so everything batches together.
"""
import math
import os

import bmesh
import bpy
from mathutils import Vector

SHARED = """Dark enamel|Asphalt aggregate|Washed terrazzo|Aged ivory|Old ochre limewash|Painted steel|
Brushed aluminium|Smoke blue window|Oiled cypress|Petrol blue enamel|Oxide iron roof|Vermilion lacquer|
Postal green|Tyre rubber|Satin nickel|Lamp • tungsten|Lamp • vermilion silk|Jade ceramic mosaic|
Milk bar yellow|Oxblood enamel|Cotton canvas|Seat hide|Sign brass|Jacaranda bloom|Faded apricot stucco|
Weatherboards • eucalypt|Brisbane River glaze""".replace("\n", "").split("|")


def mat(name, rgb=(.6, .6, .6), rough=.6, image=None, emit=0.0, alpha=False, tex_dir="", metal=0.0):
    m = bpy.data.materials.get(name) or bpy.data.materials.new(name)
    m.use_nodes = True
    m.use_backface_culling = True
    tree = m.node_tree
    bsdf = tree.nodes["Principled BSDF"]
    bsdf.inputs["Base Color"].default_value = (*rgb, 1)
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["Metallic"].default_value = metal
    if image:
        tex = tree.nodes.new("ShaderNodeTexImage")
        tex.image = bpy.data.images.load(os.path.join(tex_dir, image))
        tree.links.new(tex.outputs["Color"], bsdf.inputs["Base Color"])
        if emit:
            tree.links.new(tex.outputs["Color"], bsdf.inputs["Emission Color"])
            bsdf.inputs["Emission Strength"].default_value = emit
        if alpha:
            tree.links.new(tex.outputs["Alpha"], bsdf.inputs["Alpha"])
    elif emit:
        bsdf.inputs["Emission Color"].default_value = (*rgb, 1)
        bsdf.inputs["Emission Strength"].default_value = emit
    return m


def shared_materials():
    return {n: mat(n) for n in SHARED}


class Geo:
    def __init__(self, mats, rects=None):
        self.mats, self.rects, self.meshes = mats, rects or {}, {}

    def bm(self, m):
        if m not in self.meshes:
            b = bmesh.new()
            b.loops.layers.uv.new("UVMap")
            self.meshes[m] = b
        return self.meshes[m]

    def face(self, m, pts, uvs=None, scale=1.0):
        b = self.bm(self.mats[m] if isinstance(m, str) else m)
        uvl = b.loops.layers.uv.active
        f = b.faces.new([b.verts.new(p) for p in pts])
        if uvs is None:  # world-space projection along the dominant axis, so tiles line up
            n = (Vector(pts[1]) - Vector(pts[0])).cross(Vector(pts[2]) - Vector(pts[0]))
            a, c = [(1, 2), (0, 2), (0, 1)][max(range(3), key=lambda i: abs(n[i]))]
            uvs = [(p[a] / scale, p[c] / scale) for p in pts]
        for loop, uv in zip(f.loops, uvs):
            loop[uvl].uv = uv

    def cuboid(self, m, c, skip=(), scale=1.0):
        """c: 8 corners, index = xi + 2*yi + 4*zi."""
        faces = {"-x": (0, 4, 6, 2), "+x": (1, 3, 7, 5), "-y": (0, 1, 5, 4),
                 "+y": (2, 6, 7, 3), "-z": (0, 2, 3, 1), "+z": (4, 5, 7, 6)}
        for k, idx in faces.items():
            if k not in skip:
                self.face(m, [c[i] for i in idx], scale=scale)

    def box(self, m, x0, x1, y0, y1, z0, z1, skip=(), scale=1.0):
        self.cuboid(m, [(x1 if i & 1 else x0, y1 if i & 2 else y0, z1 if i & 4 else z0) for i in range(8)],
                    skip, scale)

    def rod(self, m, p, q, r):
        p, q = Vector(p), Vector(q)
        d = q - p
        u = Vector((0, 0, 1)).cross(d)
        u = (u if u.length > 1e-6 else Vector((1, 0, 0)).cross(d)).normalized()
        v = d.normalized().cross(u)
        self.cuboid(m, [p + (d if i & 1 else Vector()) + u * (r if i & 2 else -r) + v * (r if i & 4 else -r)
                        for i in range(8)])

    def cylinder(self, m, c, r, h, axis="Z", segs=12, r2=None):
        c = Vector(c)
        w = {"X": Vector((1, 0, 0)), "Y": Vector((0, 1, 0)), "Z": Vector((0, 0, 1))}[axis]
        u = {"X": Vector((0, 1, 0)), "Y": Vector((0, 0, 1)), "Z": Vector((1, 0, 0))}[axis]
        v = w.cross(u)
        ring = [u * math.cos(2 * math.pi * i / segs) + v * math.sin(2 * math.pi * i / segs) for i in range(segs)]
        top = r if r2 is None else r2
        lo, hi = [c + p * r - w * h / 2 for p in ring], [c + p * top + w * h / 2 for p in ring]
        for i in range(segs):
            j = (i + 1) % segs
            self.face(m, [lo[i], lo[j], hi[j], hi[i]])
        if top > 1e-4:
            self.face(m, hi)
        self.face(m, lo[::-1])

    def blob(self, m, c, size, subdiv=1, seed=0):
        """Low-poly faceted blob (tree crowns, clouds of leaves)."""
        import random
        rnd = random.Random(seed)
        b = bmesh.new()
        bmesh.ops.create_icosphere(b, subdivisions=subdiv, radius=1.0)
        for f in b.faces:
            pts = []
            for v in f.verts:
                k = 1 + (hash((round(v.co.x, 3), round(v.co.y, 3), round(v.co.z, 3), seed)) % 100) / 100 * .18
                pts.append(Vector((c[0] + v.co.x * size[0] * k, c[1] + v.co.y * size[1] * k, c[2] + v.co.z * size[2] * k)))
            self.face(m, pts)
        b.free()
        _ = rnd

    def sign(self, name, bl, br, tr, tl):
        u0, v0, u1, v1 = self.rects[name]
        self.face(self.mats["signs"], [bl, br, tr, tl], [(u0, v0), (u1, v0), (u1, v1), (u0, v1)])

    def flush(self, name, parent):
        for m, b in self.meshes.items():
            me = bpy.data.meshes.new(f"{name} • {m.name}")
            b.to_mesh(me)
            b.free()
            me.materials.append(m)
            ob = bpy.data.objects.new(me.name, me)
            bpy.context.scene.collection.objects.link(ob)
            ob.parent = parent
        self.meshes = {}


def export(root, path, extras=False):
    bpy.ops.object.select_all(action="DESELECT")
    for ob in [root, *root.children_recursive]:
        ob.select_set(True)
    bpy.context.view_layer.objects.active = root
    bpy.ops.export_scene.gltf(filepath=path, export_format="GLB", use_selection=True,
                              export_yup=True, export_apply=True, export_animations=False,
                              export_extras=extras)
    meshes = [o for o in root.children_recursive if o.type == "MESH"]
    print("EXPORTED", path, "objects", len(meshes), "faces", sum(len(o.data.polygons) for o in meshes))
