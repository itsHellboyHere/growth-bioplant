# Growth Bioplant — "हम पौधे कैसे उगाते हैं" ke liye ugta hua eucalyptus paudha.
# Blender ke Python console mein chalao:
#   MODE='test'; exec(open('/Users/vishalkumarvishal/Projects/growth-bioplant/media-src/grow-3d/grow.py').read())
# MODE = 'test' (5 still frames, chhote) | 'full' (poori 180 frame animation)
import bpy, bmesh, math, random, os
from mathutils import Vector, Euler

MODE = globals().get('MODE', 'test')
OUT = '/Users/vishalkumarvishal/Projects/growth-bioplant/media-src/grow-3d/'
random.seed(7)
D = math.radians

# ---------- saaf scene ----------
for coll in (bpy.data.objects, bpy.data.meshes, bpy.data.curves, bpy.data.materials,
             bpy.data.lights, bpy.data.cameras, bpy.data.node_groups):
    for x in list(coll):
        try: coll.remove(x)
        except Exception: pass
sc = bpy.context.scene
sc.frame_start, sc.frame_end = 1, 180
sc.render.fps = 30

def link(ob):
    sc.collection.objects.link(ob); return ob

def principled(name, color, rough=0.5):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*color, 1)
    b.inputs['Roughness'].default_value = rough
    return m, b

def key_alpha(bsdf, frames_vals):
    a = bsdf.inputs['Alpha']
    for f, v in frames_vals:
        a.default_value = v; a.keyframe_insert('default_value', frame=f)

# ---------- materials ----------
def leaf_material():
    m = bpy.data.materials.new('Leaf'); m.use_nodes = True
    nt = m.node_tree; N = nt.nodes; L = nt.links
    b = N['Principled BSDF']; out = N['Material Output']
    b.inputs['Roughness'].default_value = 0.55
    b.inputs['Specular IOR Level'].default_value = 0.18  # patte par safed chamak kam
    uv = N.new('ShaderNodeTexCoord'); sep = N.new('ShaderNodeSeparateXYZ')
    L.new(uv.outputs['UV'], sep.inputs[0])
    ramp = N.new('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].color = (0.07, 0.22, 0.04, 1)
    ramp.color_ramp.elements[1].color = (0.15, 0.40, 0.09, 1)
    L.new(sep.outputs['Y'], ramp.inputs[0])
    att = N.new('ShaderNodeAttribute'); att.attribute_type = 'OBJECT'; att.attribute_name = 'young'
    mix = N.new('ShaderNodeMix'); mix.data_type = 'RGBA'
    L.new(att.outputs['Fac'], mix.inputs['Factor'])
    L.new(ramp.outputs['Color'], mix.inputs[6])
    mix.inputs[7].default_value = (0.42, 0.11, 0.05, 1)
    # beech ki nas (midrib)
    sub = N.new('ShaderNodeMath'); sub.operation = 'SUBTRACT'; sub.inputs[1].default_value = 0.5
    L.new(sep.outputs['X'], sub.inputs[0])
    ab = N.new('ShaderNodeMath'); ab.operation = 'ABSOLUTE'; L.new(sub.outputs[0], ab.inputs[0])
    mr = N.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = 0.0
    mr.inputs['From Max'].default_value = 0.035; mr.inputs['To Min'].default_value = 0.55
    mr.inputs['To Max'].default_value = 0.0
    L.new(ab.outputs[0], mr.inputs['Value'])
    mix2 = N.new('ShaderNodeMix'); mix2.data_type = 'RGBA'
    L.new(mr.outputs['Result'], mix2.inputs['Factor'])
    L.new(mix.outputs[2], mix2.inputs[6])
    mix2.inputs[7].default_value = (0.62, 0.66, 0.32, 1)
    L.new(mix2.outputs[2], b.inputs['Base Color'])
    tr = N.new('ShaderNodeBsdfTranslucent'); L.new(mix2.outputs[2], tr.inputs['Color'])
    ms = N.new('ShaderNodeMixShader'); ms.inputs[0].default_value = 0.1
    L.new(b.outputs[0], ms.inputs[1]); L.new(tr.outputs[0], ms.inputs[2])
    L.new(ms.outputs[0], out.inputs['Surface'])
    return m

def stem_material():
    m, b = principled('Stem', (0.3, 0.25, 0.1), 0.5)
    nt = m.node_tree; N = nt.nodes
    tc = N.new('ShaderNodeTexCoord'); sep = N.new('ShaderNodeSeparateXYZ')
    nt.links.new(tc.outputs['Generated'], sep.inputs[0])
    r = N.new('ShaderNodeValToRGB'); e = r.color_ramp.elements
    e[0].color = (0.20, 0.13, 0.06, 1); e[1].position = 1.0; e[1].color = (0.40, 0.09, 0.04, 1)
    mid = e.new(0.5); mid.color = (0.13, 0.24, 0.05, 1)
    nt.links.new(sep.outputs['Z'], r.inputs[0]); nt.links.new(r.outputs['Color'], b.inputs['Base Color'])
    return m

leafM = leaf_material(); stemM = stem_material()
rootM, _ = principled('Root', (0.92, 0.84, 0.66), 0.55)
soilM, soilB = principled('SoilFill', (0.11, 0.065, 0.035), 1.0)
topM, topB = principled('SoilTop', (0.10, 0.06, 0.03), 1.0)
# mitti ki sataah par daane
nt = topM.node_tree
nz = nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 900
bump = nt.nodes.new('ShaderNodeBump'); bump.inputs['Strength'].default_value = 0.6
nt.links.new(nz.outputs['Fac'], bump.inputs['Height']); nt.links.new(bump.outputs['Normal'], topB.inputs['Normal'])
cellM, cellB = principled('Cell', (0.015, 0.015, 0.017), 0.32)
# 25-45 frame: cell aur mitti "x-ray" ho jaate hain taaki jadein dikhein
key_alpha(cellB, [(25, 1.0), (45, 0.16)])
key_alpha(soilB, [(25, 1.0), (45, 0.22)])

# ---------- root-trainer cell ----------
def frustum(name, top_hw, bot_hw, z_top, z_bot, open_top=True):
    bm = bmesh.new()
    t = [bm.verts.new((sx*top_hw, sy*top_hw, z_top)) for sx, sy in ((-1,-1),(1,-1),(1,1),(-1,1))]
    b = [bm.verts.new((sx*bot_hw, sy*bot_hw, z_bot)) for sx, sy in ((-1,-1),(1,-1),(1,1),(-1,1))]
    for i in range(4):
        j = (i+1) % 4; bm.faces.new((b[i], b[j], t[j], t[i]))
    bm.faces.new(tuple(reversed(b)))
    if not open_top: bm.faces.new(tuple(t))
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    return link(bpy.data.objects.new(name, me))

cell = frustum('Cell', 0.026, 0.013, 0.006, -0.13)
s = cell.modifiers.new('solid', 'SOLIDIFY'); s.thickness = 0.0016
bv = cell.modifiers.new('bev', 'BEVEL'); bv.width = 0.0012; bv.segments = 3
cell.data.materials.append(cellM)
for p in cell.data.polygons: p.use_smooth = True

soil = frustum('SoilFill', 0.0238, 0.0118, -0.003, -0.127, open_top=False)
soil.data.materials.append(soilM)
bpy.ops.mesh.primitive_plane_add(size=0.0476, location=(0, 0, -0.0028))
top = bpy.context.active_object; top.name = 'SoilTop'; top.data.materials.append(topM)

# ---------- tana (stem) ----------
NP = 90
zs = [-0.06 + 0.68 * i / (NP - 1) for i in range(NP)]
pts = [Vector((0.012 * math.sin(z * 9) - 0.012 * math.sin(-0.54), 0.008 * math.cos(z * 7) - 0.008 * math.cos(-0.42), z)) for z in zs]
cum = [0.0]
for i in range(1, NP): cum.append(cum[-1] + (pts[i] - pts[i-1]).length)
TOT = cum[-1]
def s_at_z(z):
    i = min(range(NP), key=lambda k: abs(zs[k] - z)); return cum[i] / TOT, pts[i]

cu = bpy.data.curves.new('Stem', 'CURVE'); cu.dimensions = '3D'
cu.bevel_depth = 0.0046; cu.bevel_resolution = 4; cu.use_fill_caps = True
cu.bevel_factor_mapping_end = 'SPLINE'
sp = cu.splines.new('POLY'); sp.points.add(NP - 1)
for i, p in enumerate(pts):
    sp.points[i].co = (p.x, p.y, p.z, 1); sp.points[i].radius = 1.15 - 0.8 * (i / (NP - 1))
stem = link(bpy.data.objects.new('Stem', cu)); cu.materials.append(stemM)
S0, _ = s_at_z(0.165)  # kalam (cutting) ki lambai
G0, G1 = 80, 165       # tana in frames ke beech badhta hai
cu.bevel_factor_end = S0; cu.keyframe_insert('bevel_factor_end', frame=G0)
cu.bevel_factor_end = 1.0; cu.keyframe_insert('bevel_factor_end', frame=G1)

# ---------- patta (leaf) mesh ----------
def leaf_mesh(Lg=1.0, W=0.13):
    bm = bmesh.new(); rows = 16; cols = 5; grid = []
    for r in range(rows + 1):
        t = r / rows
        hw = W * (math.sin(math.pi * min(t, 0.999)) ** 0.85) * (1 - 0.3 * t) + 0.004
        row = []
        for c in range(cols):
            u = c / (cols - 1); x = (u - 0.5) * 2 * hw
            z = -abs(x) * 0.35 - 0.24 * t * t
            row.append(bm.verts.new((x, 0.03 + t * Lg, z)))
        grid.append(row)
    uvl = bm.loops.layers.uv.new()
    for r in range(rows):
        for c in range(cols - 1):
            f = bm.faces.new((grid[r][c], grid[r][c+1], grid[r+1][c+1], grid[r+1][c]))
            for lp, (uu, vv) in zip(f.loops, ((c, r), (c+1, r), (c+1, r+1), (c, r+1))):
                lp[uvl].uv = (uu / (cols - 1), vv / rows)
    me = bpy.data.meshes.new('LeafMesh'); bm.to_mesh(me); bm.free()
    for p in me.polygons: p.use_smooth = True
    me.materials.append(leafM); return me
LEAF = leaf_mesh()

def add_leaf(pos, az, size, young, f_on=None):
    ob = link(bpy.data.objects.new('Leaf', LEAF)); ob['young'] = young
    ob.location = pos
    m = ob.modifiers.new('sub', 'SUBSURF'); m.levels = 1; m.render_levels = 2
    e_fin = D(random.uniform(24, 52) + 22 * young)
    roll = random.uniform(-0.75, 0.75)
    if f_on is None:
        ob.rotation_euler = Euler((e_fin, roll, az)); ob.scale = (size,) * 3
        return ob
    ob.rotation_euler = Euler((D(84), 0, az)); ob.scale = (0.001,) * 3
    ob.keyframe_insert('rotation_euler', frame=f_on); ob.keyframe_insert('scale', frame=f_on)
    ob.scale = (size * 0.45, size * 0.6, size * 0.45); ob.keyframe_insert('scale', frame=f_on + 9)
    ob.rotation_euler = Euler((e_fin, roll, az)); ob.keyframe_insert('rotation_euler', frame=f_on + 22)
    ob.scale = (size,) * 3; ob.keyframe_insert('scale', frame=f_on + 22)
    return ob

nodes = [0.07, 0.115, 0.16, 0.205, 0.25, 0.295, 0.34, 0.385, 0.43, 0.47, 0.51, 0.55, 0.585]
for k, z in enumerate(nodes):
    s_k, p = s_at_z(z)
    young = max(0.0, min(1.0, (z - 0.42) / 0.16))
    size = 0.10 - 0.05 * max(0.0, (z - 0.36) / 0.23)
    az = (k % 2) * D(90) + D(random.uniform(-12, 12))
    f_on = None if z <= 0.165 else int(G0 + (s_k - S0) / (1 - S0) * (G1 - G0)) - 3
    for side in (0, math.pi):
        add_leaf(p, az + side, size * random.uniform(0.92, 1.05), young, f_on)
    # gaanth par chhote naye patte (axillary) — paudha ghana dikhe
    if 0.18 < z < 0.56:
        f2 = None if f_on is None else f_on + 12
        for side in (0, math.pi):
            add_leaf(p + Vector((0, 0, 0.006)), az + D(90) + side + D(random.uniform(-20, 20)), size * random.uniform(0.38, 0.5), min(1.0, young + 0.35), f2)
# sabse upar ki kali (bud)
_, ptop = s_at_z(0.62)
for side in (0, math.pi):
    add_leaf(ptop, D(45) + side, 0.04, 1.0, G1 - 8)

# ---------- jadein (roots) ----------
def r_lim(z):  # cell ke andar ki chaudai
    t = max(0.0, min(1.0, (z + 0.127) / 0.124)); return 0.0115 + (0.0225 - 0.0115) * t

def grow_root(start, direction, steps, step_len, thick, f_on, dur):
    p = Vector(start); d = Vector(direction).normalized(); path = [p.copy()]
    for _ in range(steps):
        d = (d + Vector((random.uniform(-.35, .35), random.uniform(-.35, .35), random.uniform(-.25, .05)))).normalized()
        d.z = min(d.z, -0.15); d.normalize()
        q = p + d * step_len
        rl = r_lim(q.z) * 0.92; h = Vector((q.x, q.y, 0))
        if h.length > rl:  # deewar se takra kar neeche ghoomti hai
            h = h.normalized() * rl; q = Vector((h.x, h.y, q.z - step_len * 0.6))
            d = Vector((-q.y, q.x, -1.2)).normalized()
        if q.z < -0.124: break
        p = q; path.append(p.copy())
    c = bpy.data.curves.new('Root', 'CURVE'); c.dimensions = '3D'
    c.bevel_depth = thick; c.bevel_resolution = 2; c.bevel_factor_mapping_end = 'SPLINE'
    spl = c.splines.new('POLY'); spl.points.add(len(path) - 1)
    for i, v in enumerate(path):
        spl.points[i].co = (v.x, v.y, v.z, 1); spl.points[i].radius = 1.0 - 0.6 * i / max(1, len(path) - 1)
    ob = link(bpy.data.objects.new('Root', c)); c.materials.append(rootM)
    c.bevel_factor_end = 0.0; c.keyframe_insert('bevel_factor_end', frame=f_on)
    c.bevel_factor_end = 1.0; c.keyframe_insert('bevel_factor_end', frame=f_on + dur)
    return path

base = Vector((pts[0].x, pts[0].y, -0.058))
for i in range(14):
    a = 2 * math.pi * i / 14 + random.uniform(-.2, .2)
    dirv = (math.cos(a) * 0.8, math.sin(a) * 0.8, -1.0)
    f_on = 35 + int(i * 3 + random.uniform(0, 6))
    path = grow_root(base + Vector((math.cos(a) * 0.002, math.sin(a) * 0.002, random.uniform(-0.004, 0.003))),
                     dirv, 34, 0.0042, 0.0011, f_on, 45)
    for b in range(3):  # chhoti shakhayein
        j = random.randint(4, max(5, len(path) - 4))
        if j >= len(path): continue
        a2 = a + random.uniform(-1.4, 1.4)
        grow_root(path[j], (math.cos(a2), math.sin(a2), -0.4), random.randint(6, 12), 0.0032, 0.0006,
                  f_on + int(45 * j / len(path)) + 4, 28)

# ---------- camera rig ----------
rig = link(bpy.data.objects.new('Rig', None))
cam = link(bpy.data.objects.new('Cam', bpy.data.cameras.new('Cam')))
cam.parent = rig; cam.data.lens = 60; cam.data.sensor_fit = 'VERTICAL'; cam.data.sensor_height = 36
tt = cam.constraints.new('TRACK_TO'); tt.target = rig; tt.track_axis = 'TRACK_NEGATIVE_Z'; tt.up_axis = 'UP_Y'
sc.camera = cam
for f, z, rz in ((1, 0.0, -22), (60, 0.01, -8), (110, 0.10, 10), (172, 0.28, 38), (180, 0.28, 40)):
    rig.location = (0, 0, z); rig.rotation_euler = (0, 0, D(rz))
    rig.keyframe_insert('location', frame=f); rig.keyframe_insert('rotation_euler', frame=f)
for f, d, h in ((1, -0.80, 0.12), (60, -0.84, 0.12), (110, -1.05, 0.16), (172, -1.45, 0.22)):
    cam.location = (0, d, h); cam.keyframe_insert('location', frame=f)

# ---------- roshni ----------
def area(name, loc, energy, size, color=(1, 1, 1)):
    l = bpy.data.lights.new(name, 'AREA'); l.energy = energy; l.size = size; l.color = color
    ob = link(bpy.data.objects.new(name, l)); ob.location = loc
    dirv = Vector((0, 0, 0.2)) - Vector(loc); ob.rotation_euler = dirv.to_track_quat('-Z', 'Y').to_euler()
area('Key', (-0.9, -1.0, 1.0), 70, 1.0, (1.0, 0.97, 0.92))
area('Rim', (0.8, 0.9, 0.8), 55, 0.6, (1.0, 0.84, 0.66))
area('Fill', (1.0, -0.7, 0.15), 18, 0.8)
w = sc.world or bpy.data.worlds.new('W'); sc.world = w; w.use_nodes = True
bg = w.node_tree.nodes.get('Background')
bg.inputs[0].default_value = (0.86, 0.83, 0.77, 1); bg.inputs[1].default_value = 0.35

# ---------- render settings ----------
r = sc.render; r.engine = 'CYCLES'; r.film_transparent = True
r.resolution_x, r.resolution_y = 960, 1200
r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA'
cy = sc.cycles; cy.use_denoising = True; cy.transparent_max_bounces = 24
try:
    pr = bpy.context.preferences.addons['cycles'].preferences
    pr.compute_device_type = 'METAL'; pr.get_devices()
    for dv in pr.devices: dv.use = True
    cy.device = 'GPU'
except Exception as ex:
    print('GPU setup fail, CPU chalega:', ex)
try:
    sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'
except Exception: pass

os.makedirs(OUT + 'test', exist_ok=True); os.makedirs(OUT + 'frames', exist_ok=True)
bpy.ops.wm.save_as_mainfile(filepath=OUT + 'grow.blend')
if MODE == 'test':
    r.resolution_percentage = 50; cy.samples = 48
    for f in (1, 40, 90, 130, 180):
        sc.frame_set(f); r.filepath = OUT + 'test/f_%03d.png' % f
        bpy.ops.render.render(write_still=True)
    print('TEST DONE')
elif MODE == 'full':
    r.resolution_percentage = 100; cy.samples = 64
    r.filepath = OUT + 'frames/f_'
    bpy.ops.render.render(animation=True)
    print('FULL DONE')
