"""Lift the Wolf125 out of assets/two-shores.glb into its own small assets/bike.glb.

The opening screen drops the bike and Henry into an empty void before the world has loaded, so the
bike has to arrive on its own. Run from the repository root:

    blender -b --python src/blender/bike.py
"""
import bpy

SRC, OUT = "assets/two-shores.glb", "assets/bike.glb"

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=SRC)
bike = bpy.data.objects["Wolf125"]
# The street file's placeholder rider goes; the ride adds Henry from assets/rider-henry.glb.
for ob in list(bike.children):
    if ob.name.startswith("Rider"):
        for c in list(ob.children_recursive) + [ob]:
            bpy.data.objects.remove(c, do_unlink=True)
keep = {bike, *bike.children_recursive}
for ob in list(bpy.data.objects):
    if ob not in keep:
        bpy.data.objects.remove(ob, do_unlink=True)
bike.parent = None
bike.location = (0, 0, 0)
bike.rotation_mode = "XYZ"
bike.rotation_euler = (0, 0, 0)

bpy.ops.object.select_all(action="DESELECT")
for ob in keep:
    ob.select_set(True)
bpy.ops.export_scene.gltf(filepath=OUT, export_format="GLB", use_selection=True,
                          export_yup=True, export_apply=True, export_animations=False)
print("EXPORTED", OUT, "objects", len(keep))
