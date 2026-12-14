import type { Metadata } from "next";
import BeyondEventHorizonClient from "./client";

export const metadata: Metadata = {
  title: "Beyond the Event Horizon | Abu Bakar",
  description:
    "Explore a cinematic 4D Black Hole experience showcasing professional portfolio, career journey, technical articles, contact information, and resume within one unified cosmic environment.",
  openGraph: {
    title: "Beyond the Event Horizon",
    description:
      "An interactive 3D Black Hole portfolio experience with 4 dimensions of professional identity",
    type: "website",
  },
};

export default function BeyondTheEventHorizonPage() {
  return <BeyondEventHorizonClient />;
}
