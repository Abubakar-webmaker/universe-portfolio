
"use client";

import Link from "next/link";
import SolarSystemScene from "./SolarSystemScene";
import AboutJourney from "./AboutJourney";

export default function AboutExperience() {
  return (
    <main className="about-experience">
      <SolarSystemScene />

      <div className="about-interface">
        <header className="about-header">
          <Link href="/" className="about-brand">
            ABUBAKAR
            <span> / UNIVERSE</span>
          </Link>

          <div className="about-page-label">
            A JOURNEY THROUGH THE UNIVERSE
          </div>

          <Link href="/" className="about-back-link">
            BACK TO EARTH
          </Link>
        </header>

        <AboutJourney />
      </div>
    </main>
  );
}
