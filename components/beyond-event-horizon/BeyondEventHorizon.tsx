"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { blogArticles } from "@/data/beyond-event-horizon";
import { BlackHoleScene } from "./BlackHoleScene";
import { CareerInfoPanel } from "./CareerOrbit";
import { ArticleViewer, EmptyArticleState } from "./KnowledgePlane";
import { ContactPanel } from "./CommunicationBeacon";
import { ResumeViewer } from "./IdentityArchive";
import { DimensionNavigation, DimensionInfo } from "./DimensionNavigation";

type DimensionType = "1d" | "2d" | "3d" | "4d";

/**
 * Main Beyond the Event Horizon Experience
 * Integrates all 4 dimensions into a single unified Black Hole environment
 */
export function BeyondEventHorizon() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeDimension, setActiveDimension] = useState<DimensionType | null>(
    null
  );
  const [scrollProgress, setScrollProgress] = useState(0);
  const [dimensionVisibility, setDimensionVisibility] = useState({
    "1d": 0,
    "2d": 0,
    "3d": 0,
    "4d": 0,
  });

  // Panels state
  const [selectedCareerMilestone, setSelectedCareerMilestone] = useState<
    number | null
  >(null);
  const [showCareerInfo, setShowCareerInfo] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<number | null>(null);
  const [showArticlePanel, setShowArticlePanel] = useState(false);
  const [selectedContact, setSelectedContact] = useState<number | null>(null);
  const [showContactPanel, setShowContactPanel] = useState(false);
  const [showResumePanel, setShowResumePanel] = useState(false);

  // Scroll-driven dimension activation
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      // Calculate scroll progress (0 to 1)
      const progress = scrollY / (documentHeight - windowHeight);
      setScrollProgress(progress);

      // Activate dimensions based on scroll position
      const sections = [
        { start: 0, end: 0.2, dimension: null as DimensionType | null },
        { start: 0.2, end: 0.4, dimension: "1d" as DimensionType },
        { start: 0.4, end: 0.6, dimension: "2d" as DimensionType },
        { start: 0.6, end: 0.8, dimension: "3d" as DimensionType },
        { start: 0.8, end: 1, dimension: "4d" as DimensionType },
      ];

      for (const section of sections) {
        if (progress >= section.start && progress < section.end) {
          setActiveDimension(section.dimension);
          break;
        }
      }

      // Calculate visibility for smooth transitions
      const newVisibility = {
        "1d": Math.max(0, Math.min(1, (progress - 0.2) / 0.2)),
        "2d": Math.max(0, Math.min(1, (progress - 0.4) / 0.2)),
        "3d": Math.max(0, Math.min(1, (progress - 0.6) / 0.2)),
        "4d": Math.max(0, Math.min(1, (progress - 0.8) / 0.2)),
      };

      setDimensionVisibility(newVisibility);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleDimensionSelect = (dimension: DimensionType) => {
    setActiveDimension(dimension);

    // Scroll to dimension
    const dimensionIndex = { "1d": 1, "2d": 2, "3d": 3, "4d": 4 }[dimension];
    const targetScroll =
      (dimensionIndex * 0.2) *
      (document.documentElement.scrollHeight - window.innerHeight);

    window.scrollTo({ top: targetScroll, behavior: "smooth" });
  };

  return (
    <div ref={containerRef} className="relative w-full bg-black">
      {/* 3D Scene Background - Fixed */}
      <div className="fixed inset-0 w-full h-screen">
        <BlackHoleScene
          dimensionActive={activeDimension}
        />
      </div>

      {/* 3D Layer Components - Rendered in Canvas Context */}
      <div className="fixed inset-0 w-full h-screen pointer-events-none">
        {/* Rendered within Canvas via Three.js */}
      </div>

      {/* Navigation */}
      <DimensionNavigation
        activeDimension={activeDimension}
        onDimensionSelect={handleDimensionSelect}
      />

      {/* Dimension Info Header */}
      <DimensionInfo activeDimension={activeDimension} />

      {/* Scroll Content Sections - For scroll-based navigation */}
      <div className="relative z-10 pointer-events-none">
        {/* Entry Section */}
        <section className="h-screen flex items-center justify-center">
          <div className="text-center pointer-events-auto">
            <h2 className="text-2xl font-mono text-gray-400 mb-2">
              Loading Cosmic Experience...
            </h2>
          </div>
        </section>

        {/* 1D Career Orbit Section */}
        <section className="h-screen flex items-center justify-center pointer-events-auto">
          <div className="max-w-md text-center">
            <h3 className="text-xl font-mono text-orange-400 mb-4">
              1D CAREER ORBIT
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              Professional Experience and Career Journey
            </p>
            <button
              onClick={() => setShowCareerInfo(true)}
              className="px-4 py-2 border border-orange-600 text-orange-400 rounded font-mono text-sm hover:bg-orange-900/20 transition"
            >
              View Career Details
            </button>
          </div>
        </section>

        {/* 2D Knowledge Signals Section */}
        <section className="h-screen flex items-center justify-center pointer-events-auto">
          <div className="max-w-md text-center">
            <h3 className="text-xl font-mono text-cyan-400 mb-4">
              2D KNOWLEDGE SIGNALS
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              Technical Articles and Blog Posts
            </p>
            {blogArticles.length === 0 ? (
              <p className="text-xs text-gray-500">
                Blog articles coming soon...
              </p>
            ) : (
              <button
                onClick={() => setShowArticlePanel(true)}
                className="px-4 py-2 border border-cyan-600 text-cyan-400 rounded font-mono text-sm hover:bg-cyan-900/20 transition"
              >
                Browse Articles
              </button>
            )}
          </div>
        </section>

        {/* 3D Communication Beacon Section */}
        <section className="h-screen flex items-center justify-center pointer-events-auto">
          <div className="max-w-md text-center">
            <h3 className="text-xl font-mono text-teal-400 mb-4">
              3D COMMUNICATION BEACON
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              Contact and Connection Destinations
            </p>
            <button
              onClick={() => setShowContactPanel(true)}
              className="px-4 py-2 border border-teal-600 text-teal-400 rounded font-mono text-sm hover:bg-teal-900/20 transition"
            >
              Open Communication
            </button>
          </div>
        </section>

        {/* 4D Identity Archive Section */}
        <section className="h-screen flex items-center justify-center pointer-events-auto">
          <div className="max-w-md text-center">
            <h3 className="text-xl font-mono text-purple-400 mb-4">
              4D IDENTITY ARCHIVE
            </h3>
            <p className="text-sm text-gray-400 mb-4">
              Professional Resume and Full Identity
            </p>
            <button
              onClick={() => setShowResumePanel(true)}
              className="px-4 py-2 border border-purple-600 text-purple-400 rounded font-mono text-sm hover:bg-purple-900/20 transition"
            >
              View Resume
            </button>
          </div>
        </section>

        {/* Final Section - Overview */}
        <section className="h-screen flex items-center justify-center pointer-events-auto">
          <div className="text-center max-w-md">
            <h3 className="text-2xl font-mono text-gray-300 mb-4">
              EXPERIENCE COMPLETE
            </h3>
            <p className="text-sm text-gray-500 mb-6">
              You have explored all four dimensions of the cosmic portfolio
              experience. Scroll up to revisit any dimension or select from the
              navigation.
            </p>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="px-6 py-2 border border-gray-600 text-gray-400 rounded font-mono text-sm hover:border-gray-400 hover:text-gray-300 transition"
            >
              Return to Entry
            </button>
          </div>
        </section>
      </div>

      {/* Information Panels */}
      <CareerInfoPanel
        isOpen={showCareerInfo}
        milestoneIndex={selectedCareerMilestone}
        onClose={() => setShowCareerInfo(false)}
      />

      <ArticleViewer
        isOpen={showArticlePanel}
        articleIndex={selectedArticle}
        onClose={() => setShowArticlePanel(false)}
      />

      <ContactPanel
        isOpen={showContactPanel}
        destinationIndex={selectedContact}
        onClose={() => setShowContactPanel(false)}
      />

      <ResumeViewer
        isOpen={showResumePanel}
        onClose={() => setShowResumePanel(false)}
      />

      {/* Empty state indicator */}
      {blogArticles.length === 0 && activeDimension === "2d" && (
        <EmptyArticleState />
      )}
    </div>
  );
}
