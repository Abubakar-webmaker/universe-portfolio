import type { Metadata } from "next";
import AboutExperience from "../../components/about/AboutExperience";

export const metadata: Metadata = {
  title: "About | Abubakar — Full Stack Developer",
  description:
    "Discover Abubakar's background, professional journey, technical expertise, education and ambitions.",
  openGraph: {
    title: "About Abubakar",
    description:
      "Explore the person, journey and ideas behind the work.",
    type: "website",
  },
};

export default function AboutPage() {
  return <AboutExperience />;
}