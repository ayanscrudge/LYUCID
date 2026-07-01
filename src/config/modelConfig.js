// ---------------------------------------------------------------------------
// MODEL CONFIG
//
// The uploaded asset was a Blender project (.blend), not a .glb — three.js
// can only load .glb/.gltf at runtime, so it could not be converted inside
// this build. Export it yourself:
//
//   Blender → File → Export → glTF 2.0 (.glb)  →  save as public/models/laptop.glb
//
// Once you drop laptop.glb into public/models/, open the site and check the
// browser console: Laptop.jsx logs the full node hierarchy on load. Use that
// list to fill in the names below.
//
// IMPORTANT: many decorative/prop laptop models (including common Poly Haven
// style "classic laptop" assets) are exported as ONE merged mesh with no
// separate lid object and no hinge joint — they were built as static set
// dressing, not as animated rigs. If LID_NODE_NAME below doesn't match
// anything in your console log, the site automatically falls back to a
// "static laptop, camera reveals the screen" mode instead of a true hinge
// rotation. To get a real hinge, separate the lid mesh from the base mesh
// in Blender (P → Separate → Selection) before exporting.
// ---------------------------------------------------------------------------

export const MODEL_PATH = "/models/laptop.glb";

export const NODE_NAMES = {
  // Substrings to search for (case-insensitive) in the loaded node names.
  lid: ["lid", "screen_lid", "display_lid", "top", "cover"],
  screen: ["screen", "display", "monitor", "panel"],
  hinge: ["hinge", "pivot"],
  keyboard: ["keyboard", "keys", "base"],
};

// If your lid mesh's pivot is already at the hinge (most rigged models),
// leave this false and the mesh rotates about its own origin.
// If the pivot is at the model's center (common on un-rigged static props),
// set this true and the code will compute a hinge pivot from the mesh's
// bounding box edge automatically.
export const COMPUTE_HINGE_FROM_BOUNDS = true;

// Scroll-mapped hinge angles (degrees), matching the brief's checkpoints.
export const HINGE_STOPS = [0, 25, 45, 70, 90, 110];

// Video crossfade checkpoints, as a fraction (0–1) of the hero scroll range.
// Project N becomes active once progress passes its threshold.
export const VIDEO_STAGE_THRESHOLDS = [0, 0.3, 0.55, 0.8];
