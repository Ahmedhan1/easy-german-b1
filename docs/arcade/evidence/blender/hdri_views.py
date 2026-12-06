# Blender (background) – renders perspective views out of a CC0 equirectangular HDRI as scene backplates,
# with a colour grade per game. Usage:
#   blender -b -P hdri_views.py -- <hdri> <outdir> <name> <yaw_deg,pitch_deg,fov_deg>;... [width height samples]
import bpy, sys, math, os, time
a = sys.argv[sys.argv.index("--") + 1:]
hdri, out, name, views = a[0], a[1], a[2], a[3]
W, H, S = (int(a[4]), int(a[5]), int(a[6])) if len(a) > 6 else (1600, 900, 8)
os.makedirs(out, exist_ok=True)
sc = bpy.context.scene
for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)
sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"; sc.cycles.samples = S; sc.cycles.use_denoising = False
sc.render.resolution_x, sc.render.resolution_y = W, H
sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Punchy"; sc.view_settings.exposure = 0.3
w = sc.world or bpy.data.worlds.new("W"); sc.world = w; w.use_nodes = True; nt = w.node_tree; nt.nodes.clear()
env = nt.nodes.new("ShaderNodeTexEnvironment"); env.image = bpy.data.images.load(hdri)
bg = nt.nodes.new("ShaderNodeBackground"); outn = nt.nodes.new("ShaderNodeOutputWorld")
nt.links.new(env.outputs[0], bg.inputs[0]); nt.links.new(bg.outputs[0], outn.inputs[0])
cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); sc.collection.objects.link(cam); sc.camera = cam
for i, v in enumerate(views.split(";")):
    yaw, pitch, fov = map(float, v.split(","))
    cam.rotation_euler = (math.radians(90 + pitch), 0, math.radians(yaw)); cam.data.angle = math.radians(fov)
    sc.render.filepath = os.path.join(out, f"{name}_{i}.png"); t = time.time()
    bpy.ops.render.render(write_still=True)
    print(f"RENDERED {sc.render.filepath} {W}x{H} {time.time() - t:.1f}s")
