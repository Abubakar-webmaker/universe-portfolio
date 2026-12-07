"use client";

import { useCallback, useState } from "react";
import WormholeScene from "./WormholeScene";
import WormholeJourney from "./WormholeJourney";
import SkillShowcase, {
  skillDepartments,
} from "./SkillShowcase";

type DepartmentId = (typeof skillDepartments)[number]["id"];

export default function SkillsExperience() {
  const [activeDepartment, setActiveDepartment] =
    useState<DepartmentId | null>(null);

  const handleDepartmentSelect = useCallback((id: string) => {
    const departmentExists = skillDepartments.some(
      (department) => department.id === id,
    );

    if (departmentExists) {
      setActiveDepartment(id as DepartmentId);
    }
  }, []);

  const handleActiveDepartmentChange = useCallback(
    (id: string | null) => {
      if (id === null) {
        setActiveDepartment(null);
        return;
      }

      handleDepartmentSelect(id);
    },
    [handleDepartmentSelect],
  );

  const selectedDepartment = skillDepartments.find(
    (department) => department.id === activeDepartment,
  );

  return (
    <main className="skills-experience">
      <WormholeScene
        onSelectDepartment={handleDepartmentSelect}
        activeDepartmentId={activeDepartment}
      />

      <WormholeJourney
        onActiveDepartmentChange={handleActiveDepartmentChange}
      />

      <div className="skills-hud" aria-live="polite">
        {selectedDepartment && (
          <div className="skills-hud-content">
            <SkillShowcase department={selectedDepartment} />

            <button
              className="skills-hud-close"
              type="button"
              aria-label="Close department information"
              onClick={() => setActiveDepartment(null)}
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>
        )}
      </div>
    </main>
  );
}