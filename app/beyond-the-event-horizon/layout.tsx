import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Beyond the Event Horizon | Abu Bakar",
  description:
    "Explore a cinematic 4D Black Hole experience showcasing professional portfolio, career journey, technical articles, contact information, and resume.",
};

export default function BeyondTheEventHorizonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <style>{`
        html.beyond-event-horizon,
        html.beyond-event-horizon body {
          overflow-x: hidden;
        }
      `}</style>
      {children}
    </>
  );
}
