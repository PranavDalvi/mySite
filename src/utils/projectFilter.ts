import type { Project } from "../types/project.ts";

const ML_TECH = ["TensorFlow", "scikit-learn", "NumPy", "OpenCV", "Machine Learning"];
const FULL_STACK_TECH = ["React", "Next.js", "Node.js", "Express", "MongoDB"];

/**
 * Matches a project against one of the UI filter categories.
 */
export function filterProject(project: Project, category: string): boolean {
  const org = project.for?.toLowerCase() ?? "";
  const name = project.projectName.toLowerCase();
  const description = project.description?.toLowerCase() ?? "";

  switch (category) {
    case "All":
    case "Top Six":
      return true;
    case "IIT Bombay":
      return org.includes("iit bombay");
    case "Excellitude":
      return org.includes("excellitude");
    case "Research":
      return org.includes("research") || name.includes("dvimaya");
    case "Personal":
    case "Personal & Tools":
      return (
        org.includes("self") ||
        org.includes("assignment") ||
        org.includes("personal")
      );
    case "Machine Learning":
      return Boolean(project.techStack?.some((t) => ML_TECH.includes(t)));
    case "Cybersecurity":
      return (
        name.includes("malware") ||
        name.includes("phishing") ||
        name.includes("risk") ||
        description.includes("cybersecurity")
      );
    case "Full Stack":
      return Boolean(project.techStack?.some((t) => FULL_STACK_TECH.includes(t)));
    default:
      return true;
  }
}
