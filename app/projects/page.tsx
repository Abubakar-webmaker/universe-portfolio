import type { Metadata } from "next";
import ProjectsExperience from "@/components/projects/ProjectsExperience";

export const metadata: Metadata = {
  title: "Projects | Abubakar — Full Stack Developer",
  description:
    "Explore Abubakar's software development projects through an interactive 3D Solar System experience.",
  openGraph: {
    title: "Projects — Abubakar",
    description: "Cinematic 3D portfolio of software engineering projects",
    type: "website",
  },
};

export default function ProjectsPage() {
  return <ProjectsExperience />;
}
