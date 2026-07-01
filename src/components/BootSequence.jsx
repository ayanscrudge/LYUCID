import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { BOOT_LINES } from "../config/siteConfig";

export function BootSequence({ onDone }) {
  const rootRef = useRef();
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const lines = rootRef.current.querySelectorAll(".boot-line");
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(rootRef.current, {
          opacity: 0,
          duration: 0.9,
          delay: 0.5,
          onComplete: finish,
        });
      },
    });
    tl.to(lines, { opacity: 1, duration: 0.05, stagger: 0.35 });

    return () => tl.kill();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function finish() {
    setDismissed(true);
    onDone?.();
  }

  function skip() {
    gsap.killTweensOf(rootRef.current);
    gsap.to(rootRef.current, { opacity: 0, duration: 0.4, onComplete: finish });
  }

  if (dismissed) return null;

  return (
    <div className="boot" ref={rootRef}>
      <div>
        {BOOT_LINES.map((line, i) => (
          <div className="boot-line" key={i}>
            {line}
            {i === BOOT_LINES.length - 1 && <span className="boot-cursor" />}
          </div>
        ))}
      </div>
      <button className="boot-skip" onClick={skip}>
        SKIP [ENTER]
      </button>
    </div>
  );
}
