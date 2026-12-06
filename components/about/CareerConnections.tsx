
"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useLayoutEffect, useMemo } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const careerStars = [
  { id: "career-2024", x: -2.2, y: 0.8, z: -7 },
  { id: "career-2025", x: 1.8, y: -0.6, z: -12 },
  { id: "career-2026-internship", x: -1.6, y: 1.2, z: -17 },
  { id: "career-2026-job", x: 2.1, y: 0.4, z: -22 },
  { id: "career-present", x: 0, y: -0.8, z: -27 },
];

type Point = {
  x: number;
  y: number;
};

/* A restrained curve that follows the direct journey,
   rather than entering from the top of the screen. */
function createJourneyPath(start: Point, end: Point) {
  const dx = end.x - start.x;
  const dy = end.y - start.y;

  const controlOne = {
    x: start.x + dx * 0.34,
    y: start.y + dy * 0.25,
  };

  const controlTwo = {
    x: start.x + dx * 0.68,
    y: start.y + dy * 0.75,
  };

  return [
    `M ${start.x.toFixed(2)} ${start.y.toFixed(2)}`,
    `C ${controlOne.x.toFixed(2)} ${controlOne.y.toFixed(2)},`,
    `${controlTwo.x.toFixed(2)} ${controlTwo.y.toFixed(2)},`,
    `${end.x.toFixed(2)} ${end.y.toFixed(2)}`,
  ].join(" ");
}

function projectStar(
  camera: THREE.Camera,
  star: (typeof careerStars)[number]
): Point | null {
  const projected = new THREE.Vector3(
    star.x,
    star.y,
    star.z
  );

  projected.project(camera);

  if (
    !Number.isFinite(projected.x) ||
    !Number.isFinite(projected.y) ||
    projected.z < -1 ||
    projected.z > 1
  ) {
    return null;
  }

  return {
    x: (projected.x * 0.5 + 0.5) * window.innerWidth,
    y: (-projected.y * 0.5 + 0.5) * window.innerHeight,
  };
}

function getCardAnchor(
  card: HTMLElement,
  side: string
): Point {
  const rect = card.getBoundingClientRect();

  return {
    x: side === "left" ? rect.right : rect.left,
    y: rect.top + rect.height * 0.5,
  };
}

/* =========================================
   PROJECT REAL 3D STARS INTO THE SVG LAYER
========================================= */

function CareerConnectionProjection() {
  const { camera } = useThree();

  const stars = useMemo(() => careerStars, []);

  useFrame(() => {
    camera.updateMatrixWorld(true);

    stars.forEach((star, index) => {
      const section = document.getElementById(star.id);

      const card = section?.querySelector(
        ".about-section-content"
      ) as HTMLElement | null;

      if (!section || !card) return;

      const side = section.classList.contains(
        "about-destination-left"
      )
        ? "left"
        : "right";

      const cardAnchor = getCardAnchor(card, side);
      const starPoint = projectStar(camera, star);

      const incoming = document.getElementById(
        `career-incoming-${star.id}`
      ) as SVGPathElement | null;

      if (incoming) {
        incoming.setAttribute(
          "d",
          starPoint
            ? createJourneyPath(starPoint, cardAnchor)
            : ""
        );
      }

      const nextStar = stars[index + 1];

      const outgoing = document.getElementById(
        `career-outgoing-${star.id}`
      ) as SVGPathElement | null;

      if (outgoing && nextStar) {
        const nextPoint = projectStar(camera, nextStar);

        outgoing.setAttribute(
          "d",
          nextPoint
            ? createJourneyPath(cardAnchor, nextPoint)
            : ""
        );
      }
    });
  });

  return null;
}

/* =========================================
   TRAVELING LIGHT PARTICLE
========================================= */

function addTravelingParticle(
  timeline: gsap.core.Timeline,
  path: SVGPathElement,
  particle: SVGCircleElement
) {
  const progress = { value: 0 };

  timeline.set(particle, { opacity: 1 }, 0);

  timeline.to(
    progress,
    {
      value: 1,
      duration: 1,
      ease: "none",
      onUpdate: () => {
        try {
          const length = path.getTotalLength();

          if (!length) return;

          const point = path.getPointAtLength(
            length * progress.value
          );

          particle.setAttribute("cx", String(point.x));
          particle.setAttribute("cy", String(point.y));
        } catch {
          // The projected path may not be ready yet.
        }
      },
    },
    0
  );

  timeline.to(
    particle,
    {
      opacity: 0,
      duration: 0.12,
    },
    0.88
  );
}

/* =========================================
   SCROLL-DRIVEN CONNECTED STORY
========================================= */

function CareerConnectionTimeline() {
  useLayoutEffect(() => {
    const story = document.getElementById("about-story");

    if (!story) return;

    const context = gsap.context(() => {
      careerStars.forEach((star, index) => {
        const section = document.getElementById(star.id);

        const card = section?.querySelector(
          ".about-section-content"
        ) as HTMLElement | null;

        const incoming = document.getElementById(
          `career-incoming-${star.id}`
        ) as SVGPathElement | null;

        const incomingParticle = document.getElementById(
          `career-incoming-particle-${star.id}`
        ) as SVGCircleElement | null;

        if (!section || !card || !incoming || !incomingParticle) {
          console.warn(
            `Career connection elements missing for ${star.id}`
          );
          return;
        }

        const textElements = Array.from(
          card.querySelectorAll<HTMLElement>(
            ".about-eyebrow, .about-destination-label, h2, p"
          )
        );

        /*
         * IMPORTANT:
         * Do not hide the card or text.
         * The section must remain readable even if
         * an animation does not start.
         */

        gsap.set(card, {
          y: 0,
          filter: "none",
        });

        gsap.set(textElements, {
          y: 0,
        });

        // STAGE 1: Star -> its own content.
        const incomingTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 0%",
            end: "top -28%",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        incomingTimeline.fromTo(
          incoming,
          {
            strokeDashoffset: 100,
            opacity: 0,
          },
          {
            strokeDashoffset: 0,
            opacity: 1,
            duration: 0.8,
            ease: "none",
          }
        );

        addTravelingParticle(
          incomingTimeline,
          incoming,
          incomingParticle
        );

        // Content moves into place without being hidden.
        incomingTimeline.fromTo(
          card,
          {
            y: 20,
            filter: "blur(4px)",
          },
          {
            y: 0,
            filter: "blur(0px)",
            duration: 0.75,
            ease: "none",
            immediateRender: false,
          },
          0.12
        );

        incomingTimeline.fromTo(
          textElements,
          {
            y: 12,
          },
          {
            y: 0,
            duration: 0.45,
            stagger: 0.12,
            ease: "none",
            immediateRender: false,
          },
          0.28
        );

        // STAGE 2: Current content -> next career star.
        const nextStar = careerStars[index + 1];

        const outgoing = document.getElementById(
          `career-outgoing-${star.id}`
        ) as SVGPathElement | null;

        const outgoingParticle = document.getElementById(
          `career-outgoing-particle-${star.id}`
        ) as SVGCircleElement | null;

        if (!nextStar || !outgoing || !outgoingParticle) {
          return;
        }

        const outgoingTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "bottom 48%",
            end: "bottom 8%",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        // The previous star-to-content branch fades away.
        outgoingTimeline.to(
          incoming,
          {
            opacity: 0,
            duration: 0.25,
          },
          0
        );

        outgoingTimeline.fromTo(
          outgoing,
          {
            strokeDashoffset: 100,
            opacity: 0,
          },
          {
            strokeDashoffset: 0,
            opacity: 1,
            duration: 0.85,
            ease: "none",
          },
          0
        );

        addTravelingParticle(
          outgoingTimeline,
          outgoing,
          outgoingParticle
        );
      });
      
      // End the complete career connection system before the Moon.
      const moonEducationSection =
        document.getElementById("moon-education");

      const connectionLayer = story.querySelector(
        ".about-connector-layer"
      ) as SVGSVGElement | null;

      if (moonEducationSection && connectionLayer) {
        gsap.fromTo(
          connectionLayer,
          {
            autoAlpha: 1,
          },
          {
            autoAlpha: 0,
            ease: "none",
            immediateRender: false,
            scrollTrigger: {
              trigger: moonEducationSection,
              start: "top 92%",
              end: "top 55%",
              scrub: 1,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      ScrollTrigger.refresh();
    }, story);

    return () => {
      context.revert();
    };
  }, []);

  return null;
}

export default function CareerConnections() {
  return (
    <>
      <CareerConnectionProjection />
      <CareerConnectionTimeline />
    </>
  );
}
