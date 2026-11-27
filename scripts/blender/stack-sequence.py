"""
stack-sequence.py -- "Section through a DevIt project" exploded axonometric.

Renders the 48-frame scroll sequence used on the site: four stacked slabs
(SEARCH / BUILD / DESIGN / BRAND) plus a phone slab, drawn as Freestyle
technical linework (#141619) over flat matte fills (#f7f8f5, BRAND top face
#fcbd1c only) on a transparent background. Frame 1 = assembled stack (0.02
gaps), frame 48 = fully exploded (~2.2x assembled height), smoothstep eased,
with a -3deg -> +3deg turn about Z. True isometric orthographic camera.

Re-run from the repo root (Blender 5.x + ffmpeg with libwebp on PATH):

  "C:/Program Files/Blender Foundation/Blender 5.3/blender.exe" -b \
      --factory-startup -P scripts/blender/stack-sequence.py -- \
      --out <tmp_png_dir> --webp public/sequences/stack

  This runs as a driver: it renders the PNGs in chunks of --chunk frames, each
  chunk in a fresh Blender process (EEVEE on Vulkan can lose the device after
  ~16-40 consecutive renders in one process), retries missing/blank frames,
  then encodes f001..f048.webp, poster.webp (= f048) and manifest.json.

Options:
  --out DIR        PNG frame directory (default ./stack_png)
  --webp DIR       encode WebP + poster + manifest into DIR (skip if omitted)
  --res WxH        render size (default 1200x960; line width scales with W)
  --samples N      EEVEE AA samples (default 16)
  --chunk N        frames per Blender process (default 8)
  --ffmpeg PATH    ffmpeg binary (default: ffmpeg on PATH)
  --frames 1,24,48 worker mode: render just these frames into --out

Encoding note: lossy VP8 WebP costs ~45-52 KB per frame for this thin black
linework (the colour plane dominates, even at q30). Instead every pixel is
snapped to a 26-entry palette (ink / paper / canary, their anti-alias ramps
and ink/paper alpha ramps) and encoded as palette WebP (VP8L, alpha kept):
~8-16 KB per frame, visually identical to the PNG, exact brand colours.
"""

import math
import os
import shutil
import subprocess
import sys
import time

import bpy

# --------------------------------------------------------------------------
# args
# --------------------------------------------------------------------------
argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []


def arg(name, default=None):
    if name in argv:
        return argv[argv.index(name) + 1]
    return default


SCRIPT = os.path.abspath(__file__)
NFRAMES = 48
OUT_DIR = os.path.abspath(arg("--out", os.path.join(os.getcwd(), "stack_png")))
WEBP_DIR = arg("--webp")
RES_X, RES_Y = (int(v) for v in arg("--res", "1200x960").lower().split("x"))
SAMPLES = int(arg("--samples", "16"))
CHUNK = int(arg("--chunk", "8"))
FFMPEG = arg("--ffmpeg") or shutil.which("ffmpeg") or "ffmpeg"

HEX_INK, HEX_PAPER, HEX_CANARY = "#141619", "#f7f8f5", "#fcbd1c"


def hex_rgb8(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def png_path(f):
    return os.path.join(OUT_DIR, f"f{f:03d}.png")


# --------------------------------------------------------------------------
# driver: render in chunks (fresh process each), validate, encode
# --------------------------------------------------------------------------
def load_rgba8(path):
    """PNG -> (h, w, 4) uint8 array, top row first, straight alpha."""
    import numpy as np
    img = bpy.data.images.load(path, check_existing=False)
    w, h = img.size
    px = np.empty(w * h * 4, dtype=np.float32)
    img.pixels.foreach_get(px)
    bpy.data.images.remove(img)
    return (px.reshape(h, w, 4)[::-1] * 255.0 + 0.5).astype(np.uint8)


def frame_valid(path):
    """Guards against blank/garbage frames from a lost GPU device."""
    if not os.path.isfile(path):
        return False
    try:
        a = load_rgba8(path)
    except Exception:
        return False
    if a.shape[:2] != (RES_Y, RES_X):
        return False
    opaque = (a[..., 3] == 255).mean()
    ink = ((a[..., 3] > 200) & (a[..., :3].max(axis=-1) < 60)).sum()
    return opaque > 0.03 and ink > 500


def render_all():
    os.makedirs(OUT_DIR, exist_ok=True)
    t0 = time.time()
    done = set()
    for attempt in range(4):
        todo = [f for f in range(1, NFRAMES + 1) if f not in done]
        if not todo:
            break
        for i in range(0, len(todo), CHUNK):
            chunk = todo[i:i + CHUNK]
            for f in chunk:
                if os.path.isfile(png_path(f)):
                    os.remove(png_path(f))
            cmd = [bpy.app.binary_path, "-b", "--factory-startup", "-P", SCRIPT, "--",
                   "--out", OUT_DIR, "--res", f"{RES_X}x{RES_Y}", "--samples", str(SAMPLES),
                   "--frames", ",".join(str(f) for f in chunk)]
            subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            for f in chunk:
                if frame_valid(png_path(f)):
                    done.add(f)
            print(f"[stack] chunk {chunk[0]}-{chunk[-1]}: {len(done)}/{NFRAMES} ok", flush=True)
    missing = [f for f in range(1, NFRAMES + 1) if f not in done]
    if missing:
        raise RuntimeError(f"frames failed to render: {missing}")
    print(f"[stack] rendered {NFRAMES} frames in {time.time() - t0:.0f}s", flush=True)


def build_palette(steps=6):
    import numpy as np
    k, p, y = (np.array(hex_rgb8(h), dtype=np.float64) for h in (HEX_INK, HEX_PAPER, HEX_CANARY))
    ts = np.linspace(0.0, 1.0, steps + 1)
    ents = [(0, 0, 0, 0)]
    for a, b in ((k, p), (k, y)):            # opaque anti-alias ramps
        ents += [(*(a * (1 - t) + b * t), 255) for t in ts]
    ents += [(*(p * (1 - t) + y * t), 255) for t in (1 / 3, 2 / 3)]
    for al in ts[1:-1]:                       # edges against transparency
        ents += [(*k, 255 * al), (*p, 255 * al)]
    return np.unique(np.round(np.array(ents)), axis=0).astype(np.uint8)


def snap(arr, pal):
    import numpy as np
    h, w, _ = arr.shape
    flat = arr.reshape(-1, 4)
    out = np.zeros_like(flat)

    def key(x):
        x = x.astype(np.int64)
        return (x[:, 0] << 24) | (x[:, 1] << 16) | (x[:, 2] << 8) | x[:, 3]

    def premul(x):
        x = x.astype(np.float32)
        return np.concatenate([x[:, :3] * x[:, 3:4] / 255.0, x[:, 3:4]], axis=1)

    vis = np.where(flat[:, 3] > 0)[0]
    hit = np.isin(key(flat[vis]), key(pal))
    out[vis[hit]] = flat[vis[hit]]
    miss = vis[~hit]
    ppal = premul(pal)
    for s in range(0, len(miss), 100000):
        idx = miss[s:s + 100000]
        d = ((premul(flat[idx])[:, None, :] - ppal[None, :, :]) ** 2).sum(axis=-1)
        out[idx] = pal[d.argmin(axis=1)]
    return out.reshape(h, w, 4)


def encode_all():
    import json
    dst = os.path.abspath(WEBP_DIR)
    os.makedirs(dst, exist_ok=True)
    pal = build_palette()
    total = 0
    for f in range(1, NFRAMES + 1):
        a = snap(load_rgba8(png_path(f)), pal)
        h, w, _ = a.shape
        out = os.path.join(dst, f"f{f:03d}.webp")
        cmd = [FFMPEG, "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgba",
               "-s", f"{w}x{h}", "-i", "-", "-c:v", "libwebp", "-lossless", "1",
               "-compression_level", "6", "-f", "webp", out]
        subprocess.run(cmd, input=a.tobytes(), check=True)
        total += os.path.getsize(out)
    shutil.copyfile(os.path.join(dst, f"f{NFRAMES:03d}.webp"), os.path.join(dst, "poster.webp"))
    manifest = {
        "frames": NFRAMES,
        "width": RES_X,
        "height": RES_Y,
        "pattern": "/sequences/stack/f%03d.webp",
        "poster": "/sequences/stack/poster.webp",
        "bytesTotal": total,
    }
    with open(os.path.join(dst, "manifest.json"), "w", encoding="utf-8") as fh:
        json.dump(manifest, fh, indent=2)
        fh.write("\n")
    print(f"[stack] encoded {NFRAMES} webp frames, {total} bytes -> {dst}", flush=True)


# --------------------------------------------------------------------------
# worker: build the scene and render the requested frames
# --------------------------------------------------------------------------
def render_worker(frames):
    import bmesh
    from mathutils import Vector

    os.makedirs(OUT_DIR, exist_ok=True)

    # --------------------------------------------------------------------------
    # palette (sRGB hex -> linear for emission / linestyle)
    # --------------------------------------------------------------------------


    def srgb_to_lin(c):
        return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


    def hex_lin(h):
        h = h.lstrip("#")
        return tuple(srgb_to_lin(int(h[i:i + 2], 16) / 255.0) for i in (0, 2, 4))


    INK, PAPER, CANARY = hex_lin(HEX_INK), hex_lin(HEX_PAPER), hex_lin(HEX_CANARY)

    # --------------------------------------------------------------------------
    # scene reset
    # --------------------------------------------------------------------------
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    view_layer = bpy.context.view_layer


    def flat_material(name, rgb):
        m = bpy.data.materials.new(name)
        if m.node_tree is None:
            m.use_nodes = True
        nt = m.node_tree
        nt.nodes.clear()
        em = nt.nodes.new("ShaderNodeEmission")
        em.inputs["Color"].default_value = (*rgb, 1.0)
        em.inputs["Strength"].default_value = 1.0
        out = nt.nodes.new("ShaderNodeOutputMaterial")
        nt.links.new(em.outputs[0], out.inputs["Surface"])
        m.diffuse_color = (*rgb, 1.0)
        return m


    MAT_PAPER = flat_material("paper", PAPER)
    MAT_CANARY = flat_material("canary", CANARY)

    # --------------------------------------------------------------------------
    # geometry helpers
    # --------------------------------------------------------------------------
    LIFT = 0.003  # features float this far above a slab top (avoids coplanar faces)


    def add_box(bm, x0, x1, y0, y1, z0, z1, mat=0, top_mat=None):
        c = [(x0, y0, z0), (x1, y0, z0), (x1, y1, z0), (x0, y1, z0),
             (x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1)]
        v = [bm.verts.new(p) for p in c]
        faces = [((0, 3, 2, 1), mat), ((4, 5, 6, 7), mat if top_mat is None else top_mat),
                 ((0, 1, 5, 4), mat), ((1, 2, 6, 5), mat), ((2, 3, 7, 6), mat), ((3, 0, 4, 7), mat)]
        for idx, mi in faces:
            f = bm.faces.new([v[i] for i in idx])
            f.material_index = mi


    def add_ring_prism(bm, outer, inner, z0, z1, mat=0):
        """Closed prism between two matching 2D loops (world xy), e.g. a letter with a counter."""
        n = len(outer)
        ob = [bm.verts.new((p[0], p[1], z0)) for p in outer]
        ot = [bm.verts.new((p[0], p[1], z1)) for p in outer]
        ib = [bm.verts.new((p[0], p[1], z0)) for p in inner]
        it = [bm.verts.new((p[0], p[1], z1)) for p in inner]
        for i in range(n):
            j = (i + 1) % n
            for quad in ((ot[i], ot[j], it[j], it[i]),      # top
                         (ob[i], ib[i], ib[j], ob[j]),      # bottom
                         (ob[i], ob[j], ot[j], ot[i]),      # outer wall
                         (ib[i], it[i], it[j], ib[j])):     # inner wall
                f = bm.faces.new(quad)
                f.material_index = mat


    class Page:
        """Maps page coords (u = right, v = down, origin top-left) onto a slab top.

        Page 'up' points to world -X and page 'right' to world +Y, so the page's
        top-left corner sits at the visible left vertex of the iso rhombus.
        """

        def __init__(self, cx, cy, width_u, height_v, top_z):
            self.cx, self.cy, self.w, self.h, self.z = cx, cy, width_u, height_v, top_z

        def to_world(self, u, v):
            return (self.cx - self.h / 2 + v, self.cy - self.w / 2 + u)

        def rect(self, bm, u0, v0, w, h, height, base=None, mat=0):
            z0 = (self.z if base is None else base) + LIFT
            x0, y0 = self.to_world(u0, v0)
            add_box(bm, x0, x0 + h, y0, y0 + w, z0, z0 + height, mat)
            return z0 + height


    def new_layer_object(name, build_fn):
        me = bpy.data.meshes.new(name)
        bm = bmesh.new()
        build_fn(bm)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
        bm.to_mesh(me)
        bm.free()
        me.materials.append(MAT_PAPER)
        me.materials.append(MAT_CANARY)
        ob = bpy.data.objects.new(name, me)
        scene.collection.objects.link(ob)
        return ob


    T = 0.12  # slab thickness

    # ---- 1. SEARCH ------------------------------------------------------------
    SEARCH_W, SEARCH_H = 4.2, 2.8   # page width (world Y), page height (world X)


    def build_search(bm):
        add_box(bm, -SEARCH_H / 2, SEARCH_H / 2, -SEARCH_W / 2, SEARCH_W / 2, 0, T)
        p = Page(0, 0, SEARCH_W, SEARCH_H, T)
        # top result: short, taller bar + rank marker
        p.rect(bm, 0.32, 0.36, 0.18, 0.26, 0.10)
        p.rect(bm, 0.64, 0.36, 1.10, 0.26, 0.10)
        # remaining results: thin bars of varying length
        for v0, length in ((1.02, 3.30), (1.50, 2.70), (1.98, 3.15), (2.42, 1.90)):
            p.rect(bm, 0.32, v0, 0.18, 0.22, 0.035)
            p.rect(bm, 0.64, v0, length, 0.22, 0.035)


    # ---- 2. BUILD -------------------------------------------------------------
    BUILD_W, BUILD_H = 4.2, 2.8


    def build_build(bm):
        add_box(bm, -BUILD_H / 2, BUILD_H / 2, -BUILD_W / 2, BUILD_W / 2, 0, T)
        p = Page(0, 0, BUILD_W, BUILD_H, T)
        # rail (left, full height) + short toolbar
        p.rect(bm, 0.30, 0.30, 0.12, 2.20, 0.05)
        p.rect(bm, 0.70, 0.34, 1.00, 0.16, 0.035)
        # 3 x 2 grid of component blocks
        heights = ((0.10, 0.06, 0.08), (0.06, 0.09, 0.06))
        cw, ch, gu, gv = 1.00, 0.72, 0.14, 0.16
        for r in range(2):
            for c in range(3):
                p.rect(bm, 0.70 + c * (cw + gu), 0.88 + r * (ch + gv), cw, ch, heights[r][c])


    # ---- 3. DESIGN (16:10) + phone (9:19.5) -----------------------------------
    DESIGN_W, DESIGN_H = 4.0, 2.5
    PHONE_W, PHONE_H = 0.8, 0.8 * 19.5 / 9.0
    PHONE_T = 0.10
    PHONE_CX, PHONE_CY = 0.10, DESIGN_W / 2 + 0.38 + PHONE_W / 2


    def build_design(bm):
        add_box(bm, -DESIGN_H / 2, DESIGN_H / 2, -DESIGN_W / 2, DESIGN_W / 2, 0, T)
        p = Page(0, 0, DESIGN_W, DESIGN_H, T)
        # header bar: logo stub + nav plate
        p.rect(bm, 0.20, 0.18, 0.42, 0.22, 0.04)
        p.rect(bm, 2.30, 0.18, 1.50, 0.22, 0.03)
        # hero block with headline + CTA
        top = p.rect(bm, 0.20, 0.58, 3.60, 0.88, 0.07)
        p.rect(bm, 0.40, 0.74, 1.90, 0.14, 0.035, base=top)
        p.rect(bm, 0.40, 0.96, 1.30, 0.10, 0.035, base=top)
        p.rect(bm, 0.40, 1.16, 0.70, 0.16, 0.05, base=top)
        # row of 3 cards
        cw, gap = (3.60 - 2 * 0.14) / 3, 0.14
        for c in range(3):
            p.rect(bm, 0.20 + c * (cw + gap), 1.64, cw, 0.66, 0.05)

        # phone slab beside the screen, same layer height
        px0, px1 = PHONE_CX - PHONE_H / 2, PHONE_CX + PHONE_H / 2
        py0, py1 = PHONE_CY - PHONE_W / 2, PHONE_CY + PHONE_W / 2
        add_box(bm, px0, px1, py0, py1, 0, PHONE_T)
        q = Page(PHONE_CX, PHONE_CY, PHONE_W, PHONE_H, PHONE_T)
        q.rect(bm, 0.10, 0.12, 0.58, 0.12, 0.035)
        q.rect(bm, 0.10, 0.34, 0.52, 0.52, 0.045)
        q.rect(bm, 0.10, 0.98, 0.48, 0.10, 0.035)
        q.rect(bm, 0.10, 1.18, 0.34, 0.10, 0.035)


    # ---- 4. BRAND -------------------------------------------------------------
    BRAND_S = 1.7


    def d_loops(x0, xc, r, t, n_arc=28):
        """Outer/inner loops of a bold 'D' in page-up coords (a = right, b = up)."""

        def loop(ax0, rr):
            pts = []
            # bottom straight (stem -> bowl)
            for k in range(2):
                pts.append((ax0 + (xc - ax0) * k / 2, -rr))
            # bowl arc -90 -> +90
            for k in range(n_arc):
                ang = -math.pi / 2 + math.pi * k / n_arc
                pts.append((xc + rr * math.cos(ang), rr * math.sin(ang)))
            # top straight (bowl -> stem)
            for k in range(2):
                pts.append((xc + (ax0 - xc) * k / 2, rr))
            # stem down
            for k in range(4):
                pts.append((ax0, rr - 2 * rr * k / 4))
            return pts

        return loop(x0, r), loop(x0 + t, r - t)


    def build_brand(bm):
        h = BRAND_S / 2
        add_box(bm, -h, h, -h, h, 0, T, mat=0, top_mat=1)
        outer, inner = d_loops(x0=-0.46, xc=-0.06, r=0.50, t=0.21)
        # page-up coords (a right, b up) -> world: x = -b, y = a ; nudge to optical centre
        off_a = -0.02

        def to_world(pt):
            return (-pt[1], pt[0] + off_a)

        add_ring_prism(bm, [to_world(p) for p in outer], [to_world(p) for p in inner],
                       T + LIFT, T + LIFT + 0.10, mat=0)


    # --------------------------------------------------------------------------
    # build objects
    # --------------------------------------------------------------------------
    stack = bpy.data.objects.new("Stack", None)
    scene.collection.objects.link(stack)

    LAYERS = []
    for name, fn, feat_h in (("SEARCH", build_search, 0.10),
                             ("BUILD", build_build, 0.10),
                             ("DESIGN", build_design, 0.07 + 0.05 + LIFT * 2),
                             ("BRAND", build_brand, 0.10)):
        ob = new_layer_object(name, fn)
        ob.parent = stack
        LAYERS.append((ob, feat_h))

    # assembled z of each layer: stacked with 0.02 clearance above tallest feature
    Z_ASSEMBLED = [0.0]
    for ob, fh in LAYERS[:-1]:
        Z_ASSEMBLED.append(Z_ASSEMBLED[-1] + T + fh + LIFT + 0.02)

    ROT_START, ROT_END = math.radians(-3.0), math.radians(3.0)
    TARGET_RATIO = 2.2

    # --------------------------------------------------------------------------
    # camera (true isometric axonometric, orthographic)
    # --------------------------------------------------------------------------
    cam_data = bpy.data.cameras.new("Cam")
    cam_data.type = "ORTHO"
    cam = bpy.data.objects.new("Cam", cam_data)
    scene.collection.objects.link(cam)
    scene.camera = cam
    cam.rotation_euler = (math.radians(54.735610), 0.0, math.radians(45.0))
    view_layer.update()
    R = cam.matrix_world.to_3x3()
    RIGHT = R @ Vector((1, 0, 0))
    UP = R @ Vector((0, 1, 0))
    FWD = R @ Vector((0, 0, -1))


    def smoothstep(t):
        t = max(0.0, min(1.0, t))
        return t * t * (3 - 2 * t)


    def pose(frame, pitch):
        t = (frame - 1) / (NFRAMES - 1)
        e = smoothstep(t)
        stack.rotation_euler = (0, 0, ROT_START + (ROT_END - ROT_START) * e)
        zs = [Z_ASSEMBLED[i] + (i * pitch - Z_ASSEMBLED[i]) * e for i in range(len(LAYERS))]
        # explode about the stack's middle so the drawing stays centred in frame
        shift = (zs[-1] - Z_ASSEMBLED[-1]) / 2
        for (ob, _), z in zip(LAYERS, zs):
            ob.location = (0, 0, z - shift)
        view_layer.update()


    def screen_bbox():
        xs, ys = [], []
        for ob, _ in LAYERS:
            mw = ob.matrix_world
            for v in ob.data.vertices:
                w = mw @ v.co
                xs.append(w.dot(RIGHT))
                ys.append(w.dot(UP))
        return min(xs), max(xs), min(ys), max(ys)


    def height_at(frame, pitch):
        pose(frame, pitch)
        b = screen_bbox()
        return b[3] - b[2]


    h0 = height_at(1, 1.0)
    lo, hi = 0.2, 6.0
    for _ in range(50):
        mid = (lo + hi) / 2
        if height_at(NFRAMES, mid) < TARGET_RATIO * h0:
            lo = mid
        else:
            hi = mid
    PITCH = (lo + hi) / 2
    print(f"[stack] assembled screen height {h0:.3f}; exploded pitch {PITCH:.3f}")

    # framing: union of all frames, 6% margin each side
    bx0 = by0 = 1e9
    bx1 = by1 = -1e9
    for f in range(1, NFRAMES + 1):
        pose(f, PITCH)
        a, b, c, d = screen_bbox()
        bx0, bx1, by0, by1 = min(bx0, a), max(bx1, b), min(by0, c), max(by1, d)
    MARGIN = 0.06
    need_w = (bx1 - bx0) / (1 - 2 * MARGIN)
    need_h = (by1 - by0) / (1 - 2 * MARGIN)
    aspect = RES_X / RES_Y
    cam_data.ortho_scale = max(need_w, need_h * aspect) if aspect >= 1 else max(need_w / aspect, need_h)
    centre = RIGHT * ((bx0 + bx1) / 2) + UP * ((by0 + by1) / 2)
    cam.location = centre - FWD * 40.0
    cam_data.clip_start = 0.1
    cam_data.clip_end = 100.0
    print(f"[stack] ortho_scale {cam_data.ortho_scale:.3f}")

    # --------------------------------------------------------------------------
    # render settings
    # --------------------------------------------------------------------------
    r = scene.render
    r.engine = "BLENDER_EEVEE"
    r.resolution_x, r.resolution_y, r.resolution_percentage = RES_X, RES_Y, 100
    r.film_transparent = True
    r.dither_intensity = 0.0
    try:
        r.filter_size = 1.2
    except Exception:
        pass
    r.image_settings.file_format = "PNG"
    r.image_settings.color_mode = "RGBA"
    r.image_settings.color_depth = "8"
    r.image_settings.compression = 15
    try:
        scene.eevee.taa_render_samples = SAMPLES
    except Exception:
        pass

    vs = scene.view_settings
    vs.view_transform = "Standard"
    vs.look = "None"
    vs.exposure = 0.0
    vs.gamma = 1.0

    world = bpy.data.worlds.new("World")
    scene.world = world
    if world.node_tree is None:
        world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    if bg:
        bg.inputs["Color"].default_value = (0, 0, 0, 1)
        bg.inputs["Strength"].default_value = 0.0

    # Freestyle
    r.use_freestyle = True
    r.line_thickness_mode = "ABSOLUTE"
    r.line_thickness = 1.0
    fs = view_layer.freestyle_settings
    fs.mode = "EDITOR"
    fs.crease_angle = math.radians(135.0)
    fs.use_culling = False
    fs.use_smoothness = False
    ls = fs.linesets[0] if len(fs.linesets) else fs.linesets.new("Ink")
    ls.select_by_visibility = True
    ls.visibility = "VISIBLE"
    ls.select_by_edge_types = True
    ls.edge_type_combination = "OR"
    ls.edge_type_negation = "INCLUSIVE"
    for attr, on in (("select_silhouette", True), ("select_border", True), ("select_crease", True),
                     ("select_external_contour", True), ("select_contour", False),
                     ("select_ridge_valley", False), ("select_suggestive_contour", False),
                     ("select_material_boundary", False), ("select_edge_mark", False)):
        setattr(ls, attr, on)
    ls.select_by_collection = False
    ls.select_by_face_marks = False
    ls.select_by_image_border = True
    style = ls.linestyle
    if style is None:
        style = bpy.data.linestyles.new("Ink")
        ls.linestyle = style
    style.color = INK
    style.alpha = 1.0
    style.thickness = 1.6 * RES_X / 1200.0
    style.thickness_position = "CENTER"
    style.caps = "ROUND"
    style.use_chaining = True
    style.chaining = "PLAIN"
    style.use_same_object = True

    # --------------------------------------------------------------------------
    # render
    # --------------------------------------------------------------------------
    for f in frames:
        pose(f, PITCH)
        scene.frame_current = f
        r.filepath = os.path.join(OUT_DIR, f"f{f:03d}.png")
        bpy.ops.render.render(write_still=True)
        print(f"[stack] wrote {r.filepath}", flush=True)

    print("[stack] worker done", flush=True)


# --------------------------------------------------------------------------
if __name__ == "__main__":
    if "--frames" in argv:
        render_worker([int(v) for v in arg("--frames").split(",")])
    else:
        render_all()
        if WEBP_DIR:
            encode_all()
