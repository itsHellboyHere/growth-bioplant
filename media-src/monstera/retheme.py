# Monstera (Giora, CC-BY-4.0) → Growth Bioplant theme: terracotta gamla, akhrot stand, halka GLB
import bpy, os
from mathutils import Vector
SRC = '/mnt/user-data/uploads/monstera_deliciosa_potted_mid-century_plant/scene.gltf'
OUT = '/tmp/mon/out/'
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=SRC)

# Gamle ka texture badlo
import numpy as np
terra = bpy.data.images.load('/tmp/mon/material_baseColor_terra.png')
buf = np.empty(terra.size[0] * terra.size[1] * 4, dtype=np.float32)
terra.pixels.foreach_get(buf)
for img in bpy.data.images:
    if img.name.startswith('material_baseColor') and img is not terra:
        img.scale(terra.size[0], terra.size[1])
        img.pixels.foreach_set(buf)
        img.update()
        img.pack()
        print('pixels swapped', img.name)
bpy.data.images.remove(terra)
# Textures chhote: patte 2048 (alpha ke kinare saaf), baaki 1024
for img in bpy.data.images:
    if img.size[0] == 0: continue
    s = 2048 if 'Mat.1_baseColor' in img.name else 1024
    if img.size[0] > s: img.scale(s, s)
    img.pack()
# Gamle ki chamak — chikni mitti jaisi
for m in bpy.data.materials:
    if m.name == 'material' and m.use_nodes:
        b = m.node_tree.nodes.get('Principled BSDF')
        if b: b.inputs['Specular IOR Level'].default_value = 0.35

# Sab ko ek root ke neeche, height = 1 unit, neeche ka sira y=0 (Three.js mein Y upar)
meshes = [o for o in bpy.data.objects if o.type == 'MESH']
bpy.context.view_layer.update()
pts = [o.matrix_world @ Vector(c) for o in meshes for c in o.bound_box]
mn = Vector((min(p.x for p in pts), min(p.y for p in pts), min(p.z for p in pts)))
mx = Vector((max(p.x for p in pts), max(p.y for p in pts), max(p.z for p in pts)))
print('bounds', mn, mx)
root = bpy.data.objects.new('GrowthMonstera', None); bpy.context.scene.collection.objects.link(root)
tops = [o for o in bpy.data.objects if o.parent is None and o is not root]
for o in tops:
    o.parent = root
h = mx.z - mn.z
k = 1.0 / h
root.scale = (k, k, k)
root.location = (-(mn.x + mx.x) / 2 * k, -(mn.y + mx.y) / 2 * k, -mn.z * k)
bpy.context.view_layer.update()
bpy.ops.wm.save_as_mainfile(filepath=OUT + 'monstera-growth.blend')
bpy.ops.export_scene.gltf(filepath=OUT + 'monstera.glb', export_format='GLB',
    export_image_format='WEBP', export_draco_mesh_compression_enable=True,
    export_draco_mesh_compression_level=6, export_yup=True, export_apply=True)
print('SIZE', os.path.getsize(OUT + 'monstera.glb') // 1024, 'KB', 'h', h)
