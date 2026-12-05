
"use client";

import Link from "next/link";
import AboutEarthScene from "./AboutEarthScene";
import AboutJourney from "./AboutJourney";

export default function AboutExperience() {
  return (
    <main className="about-experience">
      <AboutEarthScene />

      <div className="about-interface">
        <header className="about-header">
          <Link href="/" className="about-brand">
            ABUBAKAR
            <span> / UNIVERSE</span>
          </Link>

          <div className="about-page-label">
            ABOUT THE PERSON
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
