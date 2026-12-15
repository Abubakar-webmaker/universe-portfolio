
"use client";

import { useCallback, useState } from "react";
import { BlackHoleScene } from "./BlackHoleScene";

export function BeyondEventHorizon() {
  const [isSceneReady, setIsSceneReady] = useState(false);

  const handleSceneReady = useCallback(() => {
    setIsSceneReady(true);
  }, []);

  return (
    <main className="relative h-screen h-[100svh] w-full overflow-hidden bg-[#020306]">
      {/* Full-screen 3D Black Hole */}
      <div className="absolute inset-0">
        <BlackHoleScene onSceneReady={handleSceneReady} />
      </div>

      {/* Initial loading screen */}
      {!isSceneReady && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-[#020306]">
          <div className="text-center">
            <p className="font-mono text-xs tracking-[0.35em] text-white/60">
              BLACK HOLE
            </p>

            <p className="mt-3 font-mono text-[10px] tracking-[0.25em] text-orange-400/70">
              INITIALIZING
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
