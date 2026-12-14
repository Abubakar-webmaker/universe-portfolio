"use client";

import dynamic from "next/dynamic";

const BeyondEventHorizon = dynamic(
  () => import("@/components/beyond-event-horizon").then(m => ({ default: m.BeyondEventHorizon })),
  { 
    ssr: false, 
    loading: () => <div className="w-full h-screen bg-black flex items-center justify-center">
      <div className="text-center">
        <div className="text-gray-500 font-mono text-sm">Loading cosmic experience...</div>
      </div>
    </div>
  }
);

export default function BeyondEventHorizonClient() {
  return (
    <main className="w-full h-full overflow-x-hidden">
      <BeyondEventHorizon />
    </main>
  );
}
