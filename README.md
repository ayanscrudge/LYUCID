# Ayan Ansari — Cinematic Editor Portfolio

A dark, industrial, Metro Last Light-inspired portfolio built around a 3D
laptop. The visitor scrolls, the lid opens on a real hinge, the screen
powers on, and portfolio reels play *inside the display* -- nowhere else.

Stack: React + Vite, React Three Fiber, drei, GSAP ScrollTrigger.

---

## 1. Run it

```bash
npm install
npm run dev
```

Open the printed localhost URL. Scroll to open the laptop.

---

## 2. Two assets you need to drop in yourself

This build ships **fully working with placeholders** so you can see and
tune the whole experience immediately. Swap in the real files and the
placeholders disappear automatically -- no code changes required.

### A. The laptop model -> public/models/laptop.glb

You uploaded classic_laptop_4k.blend, a Blender project file. Browsers
and three.js can only load .glb/.gltf, and there is no Blender available
in the sandbox that built this, so the conversion could not happen here.

1. Open classic_laptop_4k.blend in Blender.
2. File -> Export -> glTF 2.0 (.glb).
3. Save the result as public/models/laptop.glb in this project.

**Important -- check for a separate lid mesh.** Many decorative laptop
models (this one included, most likely -- it reads as a Poly Haven-style
prop) are exported as a single merged mesh with no hinge joint, because
they were built as static set-dressing, not as animated rigs.

Open the site with your laptop.glb in place and check the browser
console -- RealLaptop.jsx logs the full node hierarchy on load, e.g.:

```
Mesh Laptop_Base
Mesh Laptop_Lid
Mesh Laptop_Screen
```

Then edit src/config/modelConfig.js:

```js
export const NODE_NAMES = {
  lid: ["lid", "your_actual_lid_name"],
  screen: ["screen", "your_actual_screen_name"],
  ...
};
```

- **If a lid mesh is found**: the site rigs a hinge pivot at its back edge
  automatically and rotates it 0-110 degrees across the scroll.
- **If no lid mesh is found**: the console prints a warning and the site
  falls back to "static laptop" mode -- the screen still powers on and the
  camera still reveals it, but there is no physical hinge rotation. To get
  a real hinge, separate the lid from the base in Blender first
  (select the lid geometry -> P -> Separate -> Selection) and re-export.

### B. Portfolio videos -> public/videos/project-1.mp4 ... project-4.mp4

The brief points to your Instagram (@lyucid.media) as the style reference
-- but video files cannot be pulled from Instagram automatically here
(the platform is not accessible for content extraction, and the clips are
copyrighted to you). Export your 4 strongest reels from DaVinci Resolve
and drop them in:

```
public/videos/project-1.mp4
public/videos/project-2.mp4
public/videos/project-3.mp4
public/videos/project-4.mp4
```

Recommended export: H.264, 1920x1200 (or similar), 15-30s loops work best
for a screen that is only ~40% of the viewport. Audio is irrelevant since
the screen always autoplays muted.

Until real files exist, the screen shows a "NO SIGNAL" placeholder card
rather than crashing.

Update titles/clients/years per project in src/config/siteConfig.js
(the PROJECTS array) -- that is also where all HUD label text comes from.

---

## 3. Editing content

Everything text-based lives in src/config/siteConfig.js: name, about
copy, skills, contact info, boot-sequence lines, HUD labels, and project
metadata. No need to touch components for copy changes.

---

## 4. How the scroll system works

- src/hooks/useHeroProgress.js pins a 500vh spacer (.hero-spacer in
  App.jsx) with GSAP ScrollTrigger and writes a 0-1 progress value into a
  ref every scroll frame (a ref, not React state, so the R3F render loop
  reads it without triggering component re-renders).
- Scene.jsx maps that progress to: hinge angle (0-110 degrees), camera
  position/look-at (slow cinematic push-in + tiny ambient drift), screen
  point-light intensity, and which two videos are crossfading.
- useVideoScreenTexture.js composites the active/next video into a 2D
  canvas every frame (crossfading in the last 25% of each stage) and
  exposes it as a single THREE.CanvasTexture applied to the screen mesh's
  map + emissiveMap -- the display genuinely renders the video, it is
  not an HTML overlay.
- After the 500vh hero stage, the canvas stays fixed behind the page as an
  ambient background (laptop idle, screen still looping) while About /
  Skills / Contact scroll on top as translucent dossier panels.

---

## 5. Performance notes

- The GLB is lazy-loaded via React.Suspense + useGLTF.preload.
- Videos use preload="auto" but only start playing once the lid begins
  opening (powerOn() in useVideoScreenTexture.js), so nothing decodes
  before it is needed.
- dpr={[1, 1.75]} caps device-pixel-ratio scaling on high-DPI screens to
  protect frame rate.
- If you profile and find the video canvas compositing is the bottleneck
  on lower-end devices, drop CANVAS_W/CANVAS_H in
  useVideoScreenTexture.js (currently 1024x640).
