import { useEffect, useRef, useState } from "react";
import { OPERATIVE, PROJECTS, HUD_LABELS } from "../config/siteConfig";
import { VIDEO_STAGE_THRESHOLDS } from "../config/modelConfig";

export function HUD({ progressRef, heroVisible }) {
  const [stageIndex, setStageIndex] = useState(0);
  const raf = useRef();

  useEffect(() => {
    function tick() {
      const p = progressRef.current;
      let s = 0;
      for (let i = VIDEO_STAGE_THRESHOLDS.length - 1; i >= 0; i--) {
        if (p >= VIDEO_STAGE_THRESHOLDS[i]) {
          s = i;
          break;
        }
      }
      setStageIndex((prev) => (prev === s ? prev : s));
      raf.current = requestAnimationFrame(tick);
    }
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [progressRef]);

  const active = PROJECTS[stageIndex];

  return (
    <>
      <div className="hud-topbar">
        <span className="brand">{OPERATIVE.name.toUpperCase()}</span>
        <span className="status">
          <span className="status-dot" />
          {HUD_LABELS.systemId} // {HUD_LABELS.status}
        </span>
      </div>

      <div className="hud-widgets" style={{ opacity: heroVisible ? 1 : 0 }}>
        <div className="hud-panel tl">
          <div className="k">MISSION</div>
          <div className="v">{active.code}</div>
        </div>
        <div className="hud-panel tr">
          <div className="k">STATUS</div>
          <div className="v">PLAYING</div>
        </div>
        <div className="hud-panel bl">
          <div className="k">CLIENT</div>
          <div className="v">{active.client}</div>
          <div className="k" style={{ marginTop: 8 }}>
            YEAR
          </div>
          <div className="v">{active.year}</div>
        </div>
        <div className="hud-panel br">
          <div className="k">SOFTWARE</div>
          <div className="v">{active.software}</div>
          <div className="k" style={{ marginTop: 8 }}>
            CATEGORY
          </div>
          <div className="v">{active.category}</div>
        </div>
      </div>

      <div className="hud-scrollcue" style={{ opacity: heroVisible ? 1 : 0 }}>
        <span>SCROLL TO DEPLOY</span>
        <span className="bar" />
      </div>
    </>
  );
}
