
"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { skillDepartments } from "./SkillShowcase";

gsap.registerPlugin(ScrollTrigger);

type WormholeJourneyProps = {
  onActiveDepartmentChange: (id: string | null) => void;
};

export default function WormholeJourney({
  onActiveDepartmentChange,
}: WormholeJourneyProps) {
  useLayoutEffect(() => {
    const story = document.getElementById("wormhole-story");

    if (!story) return;

    const context = gsap.context(() => {
      const departmentSections = gsap.utils.toArray<HTMLElement>(
        ".wormhole-department-section",
      );

      departmentSections.forEach((section, index) => {
        const departmentId = section.dataset.departmentId;

        if (!departmentId) return;

        ScrollTrigger.create({
          trigger: section,
          start: "top center",
          end: "bottom center",

          onEnter: () => {
            onActiveDepartmentChange(departmentId);
          },

          onEnterBack: () => {
            onActiveDepartmentChange(departmentId);
          },

          onLeaveBack: () => {
            if (index === 0) {
              onActiveDepartmentChange(null);
            }
          },
        });
      });

      ScrollTrigger.refresh();
    }, story);

    return () => {
      context.revert();
    };
  }, [onActiveDepartmentChange]);

  return (
    <div className="wormhole-story" id="wormhole-story">
      <section
        className="wormhole-section wormhole-opening"
        aria-label="Wormhole opening"
      />

      <section
        className="wormhole-section wormhole-approach"
        aria-label="Approaching the wormhole"
      />

      <section
        className="wormhole-section wormhole-entry"
        aria-label="Entering the wormhole"
      />

      {skillDepartments.map((department) => (
        <section
          key={department.id}
          className="wormhole-section wormhole-department-section"
          data-department-id={department.id}
          aria-label={`${department.name} department`}
        />
      ))}
    </div>
  );
}
