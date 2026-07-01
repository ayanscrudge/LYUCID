import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { PROJECTS } from "../config/siteConfig";
import { VIDEO_STAGE_THRESHOLDS } from "../config/modelConfig";

const CANVAS_W = 1024;
const CANVAS_H = 640;

/**
 * Builds one <video> per project, draws whichever pair is active into a 2D
 * canvas each frame (crossfading between them), and exposes the canvas as a
 * THREE.CanvasTexture to apply directly to the laptop screen material.
 */
export function useVideoScreenTexture() {
  const canvas = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = CANVAS_W;
    c.height = CANVAS_H;
    return c;
  }, []);

  const ctx = useMemo(() => canvas.getContext("2d"), [canvas]);

  const texture = useMemo(() => {
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    t.flipY = true;
    t.generateMipmaps = false;
    t.minFilter = THREE.LinearFilter;
    t.magFilter = THREE.LinearFilter;
    return t;
  }, [canvas]);

  const videos = useRef([]);
  const failed = useRef([]);
  const activeStage = useRef(0);
  const poweredOn = useRef(false);

  useEffect(() => {
    videos.current = PROJECTS.map((p, i) => {
      const v = document.createElement("video");
      v.src = p.video;
      v.muted = true;
      v.loop = true;
      v.playsInline = true;
      v.crossOrigin = "anonymous";
      v.preload = "auto";
      v.addEventListener("error", () => {
        failed.current[i] = true;
      });
      return v;
    });

    return () => {
      videos.current.forEach((v) => {
        v.pause();
        v.src = "";
      });
    };
  }, []);

  /** Call once the laptop lid starts opening — begins playback. */
  function powerOn() {
    if (poweredOn.current) return;
    poweredOn.current = true;
    videos.current.forEach((v) => {
      v.play().catch(() => {
        /* autoplay can be blocked until first user gesture — scroll counts on most browsers */
      });
    });
  }

  function drawNoSignal(alpha = 1) {
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "#050505";
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    ctx.strokeStyle = "#93ac52";
    ctx.globalAlpha = alpha * 0.5;
    ctx.font = "20px monospace";
    ctx.fillStyle = "#93ac52";
    ctx.textAlign = "center";
    ctx.fillText("NO SIGNAL — DROP REEL INTO /public/videos", CANVAS_W / 2, CANVAS_H / 2);
    ctx.globalAlpha = 1;
  }

  /**
   * @param {number} heroProgress 0-1 across the whole hero scroll range
   * @param {number} lidOpenFraction 0-1 how open the lid currently is
   */
  function update(heroProgress, lidOpenFraction) {
    if (!ctx) return;

    if (lidOpenFraction > 0.05) powerOn();

    // determine active + next stage from thresholds
    let stage = 0;
    for (let i = VIDEO_STAGE_THRESHOLDS.length - 1; i >= 0; i--) {
      if (heroProgress >= VIDEO_STAGE_THRESHOLDS[i]) {
        stage = i;
        break;
      }
    }
    activeStage.current = stage;
    const nextStage = Math.min(stage + 1, PROJECTS.length - 1);
    const stageStart = VIDEO_STAGE_THRESHOLDS[stage];
    const stageEnd = VIDEO_STAGE_THRESHOLDS[nextStage] ?? 1;
    const span = Math.max(stageEnd - stageStart, 0.0001);
    // only crossfade in the final 25% of a stage's range
    const localT = (heroProgress - stageStart) / span;
    const blend = THREE.MathUtils.clamp((localT - 0.75) / 0.25, 0, 1);

    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

    const screenOn = lidOpenFraction > 0.08;
    const dim = THREE.MathUtils.smoothstep(lidOpenFraction, 0.08, 0.35);

    if (!screenOn) {
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
      texture.needsUpdate = true;
      return;
    }

    const vA = videos.current[stage];
    const vB = videos.current[nextStage];
    const okA = vA && !failed.current[stage] && vA.readyState >= 2;
    const okB = vB && !failed.current[nextStage] && vB.readyState >= 2;

    if (okA) {
      ctx.globalAlpha = dim;
      drawContain(ctx, vA, CANVAS_W, CANVAS_H);
    } else {
      drawNoSignal(dim);
    }

    if (blend > 0.01 && stage !== nextStage) {
      if (okB) {
        ctx.globalAlpha = dim * blend;
        drawContain(ctx, vB, CANVAS_W, CANVAS_H);
      }
    }

    ctx.globalAlpha = 1;
    // subtle scanline pass baked into the emissive texture itself
    ctx.fillStyle = "rgba(0,0,0,0.06)";
    for (let y = 0; y < CANVAS_H; y += 3) ctx.fillRect(0, y, CANVAS_W, 1);

    texture.needsUpdate = true;
  }

  function drawContain(context, video, w, h) {
    const vw = video.videoWidth || w;
    const vh = video.videoHeight || h;
    const scale = Math.max(w / vw, h / vh); // cover, matches "maintain aspect ratio" without letterboxing on a bezel-cropped screen
    const dw = vw * scale;
    const dh = vh * scale;
    const dx = (w - dw) / 2;
    const dy = (h - dh) / 2;
    context.drawImage(video, dx, dy, dw, dh);
  }

  return { texture, update, activeStage, PROJECTS_LEN: PROJECTS.length };
}
