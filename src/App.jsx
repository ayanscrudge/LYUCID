import { useRef, useState } from "react";
import { Scene } from "./components/Scene";
import { CRTOverlay } from "./components/CRTOverlay";
import { BootSequence } from "./components/BootSequence";
import { HUD } from "./components/HUD";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Contact } from "./components/Contact";
import { useHeroProgress } from "./hooks/useHeroProgress";
import "./styles/global.css";

export default function App() {
  const spacerRef = useRef(null);
  const progressRef = useHeroProgress(spacerRef);
  const [booted, setBooted] = useState(false);

  return (
    <>
      <BootSequence onDone={() => setBooted(true)} />

      <div className="scene-layer">
        <Scene progressRef={progressRef} />
      </div>

      <CRTOverlay />

      {booted && <HUD progressRef={progressRef} heroVisible={true} />}

      {/* Tall spacer pins the hero stage: hinge, camera, and video all map
          to scroll progress across this element's height. */}
      <div className="hero-spacer" ref={spacerRef} />

      <div className="content">
        <About />
        <Skills />
        <Contact />
      </div>
    </>
  );
}
