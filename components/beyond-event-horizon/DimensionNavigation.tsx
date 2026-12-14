"use client";

import { useState } from "react";
import { dimensionConfig } from "@/data/beyond-event-horizon";

type DimensionType = "1d" | "2d" | "3d" | "4d";

interface DimensionNavigationProps {
  activeDimension: DimensionType | null;
  onDimensionSelect: (dimension: DimensionType) => void;
}

export function DimensionNavigation({
  activeDimension,
  onDimensionSelect,
}: DimensionNavigationProps) {
  const dimensions: DimensionType[] = ["1d", "2d", "3d", "4d"];

  const colorMap: Record<DimensionType, string> = {
    "1d": "border-orange-600 text-orange-400",
    "2d": "border-cyan-600 text-cyan-400",
    "3d": "border-teal-600 text-teal-400",
    "4d": "border-purple-600 text-purple-400",
  };

  return (
    <div className="fixed left-8 top-1/2 -translate-y-1/2 z-40">
      <div className="space-y-6">
        {dimensions.map((dimension) => {
          const config = dimensionConfig[dimension];
          const isActive = activeDimension === dimension;
          const colors = colorMap[dimension];

          return (
            <button
              key={dimension}
              onClick={() => onDimensionSelect(dimension)}
              className={`flex items-center gap-3 px-4 py-3 border rounded transition-all ${
                isActive
                  ? `${colors} bg-black/50 shadow-lg shadow-${dimension === "1d" ? "orange" : dimension === "2d" ? "cyan" : dimension === "3d" ? "teal" : "purple"}-500/50`
                  : "border-gray-700 text-gray-400 hover:border-gray-500 hover:text-gray-300"
              }`}
              title={config.description}
            >
              <span className="font-mono text-xs font-bold">
                {config.label}
              </span>
              {isActive && (
                <span className="inline-block w-2 h-2 rounded-full bg-current animate-pulse" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Dimension info display - shows current dimension name and description
 */
export function DimensionInfo({ activeDimension }: { activeDimension: DimensionType | null }) {
  if (!activeDimension) {
    return (
      <div className="fixed top-8 left-1/2 -translate-x-1/2 z-40 text-center pointer-events-none">
        <h1 className="text-4xl font-mono text-gray-300 mb-2">
          BEYOND THE EVENT HORIZON
        </h1>
        <p className="text-sm text-gray-500">Select a dimension to explore</p>
      </div>
    );
  }

  const config = dimensionConfig[activeDimension];

  return (
    <div className="fixed top-8 left-1/2 -translate-x-1/2 z-40 text-center pointer-events-none">
      <div className="text-sm text-gray-500 font-mono mb-1">
        DIMENSION {activeDimension.toUpperCase()}
      </div>
      <h1 className="text-3xl font-mono text-white mb-1">
        {config.label}
      </h1>
      <p className="text-sm text-gray-400">{config.description}</p>
    </div>
  );
}
