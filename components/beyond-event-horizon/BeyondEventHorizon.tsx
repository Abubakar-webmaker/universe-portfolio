
"use client";

import { useCallback, useEffect, useState } from "react";

import { blogArticles } from "@/data/beyond-event-horizon";

import { BlackHoleScene } from "./BlackHoleScene";
import { CareerInfoPanel } from "./CareerOrbit";
import {
  ArticleViewer,
  EmptyArticleState,
} from "./KnowledgePlane";
import { ContactPanel } from "./CommunicationBeacon";
import { ResumeViewer } from "./IdentityArchive";
import {
  DimensionNavigation,
  DimensionInfo,
} from "./DimensionNavigation";

type DimensionType = "1d" | "2d" | "3d" | "4d";

export function BeyondEventHorizon() {
  const [activeDimension, setActiveDimension] =
    useState<DimensionType | null>(null);

  const [isSceneReady, setIsSceneReady] = useState(false);

  const [selectedCareerMilestone, setSelectedCareerMilestone] =
    useState<number | null>(null);

  const [showCareerInfo, setShowCareerInfo] = useState(false);

  const [selectedArticle, setSelectedArticle] =
    useState<number | null>(null);

  const [showArticlePanel, setShowArticlePanel] = useState(false);

  const [selectedContact, setSelectedContact] =
    useState<number | null>(null);

  const [showContactPanel, setShowContactPanel] = useState(false);

  const [showResumePanel, setShowResumePanel] = useState(false);

  // Scene readiness callback.
  const handleSceneReady = useCallback(() => {
    setIsSceneReady(true);
  }, []);

  // Scroll determines which dimension is active.
  useEffect(() => {
    const handleScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      );

      const progress = Math.min(
        1,
        Math.max(0, window.scrollY / maxScroll),
      );

      let nextDimension: DimensionType | null = null;

      if (progress >= 0.8) {
        nextDimension = "4d";
      } else if (progress >= 0.6) {
        nextDimension = "3d";
      } else if (progress >= 0.4) {
        nextDimension = "2d";
      } else if (progress >= 0.2) {
        nextDimension = "1d";
      }

      setActiveDimension((current) =>
        current === nextDimension ? current : nextDimension,
      );
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  // Manual dimension navigation.
  const handleDimensionSelect = useCallback(
    (dimension: DimensionType) => {
      const dimensionIndex: Record<DimensionType, number> = {
        "1d": 1,
        "2d": 2,
        "3d": 3,
        "4d": 4,
      };

      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        0,
      );

      const targetScroll =
        maxScroll * dimensionIndex[dimension] * 0.2;

      window.scrollTo({
        top: targetScroll,
        behavior: "smooth",
      });
    },
    [],
  );

  // 1D — Career selection.
  const handleCareerSelect = useCallback((index: number) => {
    setSelectedCareerMilestone(index);
    setShowCareerInfo(true);
  }, []);

  // 2D — Article selection.
  const handleArticleSelect = useCallback((index: number) => {
    if (!blogArticles[index]) return;

    setSelectedArticle(index);
    setShowArticlePanel(true);
  }, []);

  // 3D — Contact destination selection.
  const handleContactSelect = useCallback((index: number) => {
    setSelectedContact(index);
    setShowContactPanel(true);
  }, []);

  // 4D — Resume selection.
  const handleResumeOpen = useCallback(() => {
    setShowResumePanel(true);
  }, []);

  // Close panels when leaving their corresponding dimension.
  useEffect(() => {
    if (activeDimension !== "1d") {
      setShowCareerInfo(false);
    }

    if (activeDimension !== "2d") {
      setShowArticlePanel(false);
    }

    if (activeDimension !== "3d") {
      setShowContactPanel(false);
    }

    if (activeDimension !== "4d") {
      setShowResumePanel(false);
    }
  }, [activeDimension]);

  return (
    <main className="relative min-h-screen w-full overflow-x-hidden bg-[#020306]">

      {/* ONE PERSISTENT BLACK HOLE CANVAS */}
      <div className="fixed inset-0 z-0 h-screen w-full">
        <BlackHoleScene
          onSceneReady={handleSceneReady}
          dimensionActive={activeDimension}
          onCareerSelect={handleCareerSelect}
          onArticleSelect={handleArticleSelect}
          onContactSelect={handleContactSelect}
          onResumeOpen={handleResumeOpen}
        />
      </div>

      {/* DIMENSION NAVIGATION */}
      <DimensionNavigation
        activeDimension={activeDimension}
        onDimensionSelect={handleDimensionSelect}
      />

      {/* SINGLE PAGE HEADER — NO DUPLICATE CENTER HEADINGS */}
      <DimensionInfo activeDimension={activeDimension} />

      {/* REAL SCENE LOADING STATE */}
      {!isSceneReady && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[#020306]">
          <div className="text-center">
            <div className="mb-3 text-xs font-mono tracking-[0.35em] text-white/60">
              EVENT HORIZON
            </div>
            <div className="text-[10px] font-mono tracking-[0.25em] text-orange-400/70">
              INITIALIZING COSMIC ENVIRONMENT
            </div>
          </div>
        </div>
      )}

      {/* SCROLL STAGES — VISUALS ARE RENDERED IN THE SAME CANVAS */}
      <div className="relative z-10 pointer-events-none">

        <section
          className="h-screen w-full"
          aria-label="Black Hole overview"
        >
          <span className="sr-only">
            Explore the central Black Hole.
          </span>
        </section>

        <section
          className="h-screen w-full"
          aria-label="1D Career Orbit"
        >
          <span className="sr-only">
            Explore professional experience and career milestones.
          </span>
        </section>

        <section
          className="h-screen w-full"
          aria-label="2D Knowledge Signals"
        >
          <span className="sr-only">
            Explore technical articles and knowledge signals.
          </span>
        </section>

        <section
          className="h-screen w-full"
          aria-label="3D Communication Beacon"
        >
          <span className="sr-only">
            Explore contact and communication destinations.
          </span>
        </section>

        <section
          className="h-screen w-full"
          aria-label="4D Identity Archive"
        >
          <span className="sr-only">
            Explore professional identity and resume archive.
          </span>
        </section>

        <section
          className="h-screen w-full"
          aria-label="Journey complete"
        >
          <span className="sr-only">
            The dimensional exploration is complete.
          </span>
        </section>
      </div>

      {/* 1D CAREER INFORMATION */}
      <CareerInfoPanel
        isOpen={showCareerInfo}
        milestoneIndex={selectedCareerMilestone}
        onClose={() => setShowCareerInfo(false)}
      />

      {/* 2D BLOG INFORMATION */}
      <ArticleViewer
        isOpen={showArticlePanel}
        articleIndex={selectedArticle}
        onClose={() => setShowArticlePanel(false)}
      />

      {activeDimension === "2d" && blogArticles.length === 0 && (
        <EmptyArticleState />
      )}

      {/* 3D CONTACT INFORMATION */}
      <ContactPanel
        isOpen={showContactPanel}
        destinationIndex={selectedContact}
        onClose={() => setShowContactPanel(false)}
      />

      {/* 4D RESUME INFORMATION */}
      <ResumeViewer
        isOpen={showResumePanel}
        onClose={() => setShowResumePanel(false)}
      />
    </main>
  );
}
