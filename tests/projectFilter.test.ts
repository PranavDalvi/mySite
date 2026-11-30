import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { filterProject } from "../src/utils/projectFilter.ts";
import type { Project } from "../src/types/project.ts";

const sampleProjects: Project[] = [
  {
    projectName: "Dvimaya - Malware Detection",
    image: "",
    url: "/projects/dvimaya",
    dateRange: "2024 - 2025",
    for: "Master's Research Project",
    techStack: ["Python", "TensorFlow", "OpenCV"],
  },
  {
    projectName: "InLuna - Advanced Phishing Detection",
    image: "",
    url: "/projects/inluna",
    dateRange: "2024 - 2026",
    for: "Excellitude Pvt Ltd",
    techStack: ["MongoDB", "Express", "React", "Node.js"],
  },
  {
    projectName: "Project Udaan",
    image: "",
    url: "/projects/udaan",
    dateRange: "2023 - 2024",
    for: "IIT Bombay",
    techStack: ["Python", "Flask", "NumPy"],
  },
  {
    projectName: "SH+ASTRA - Cyber Risk Assessment",
    description: "Enterprise cybersecurity posture platform.",
    image: "",
    url: "/projects/sh-astra",
    dateRange: "2025",
    for: "Excellitude Pvt Ltd",
    techStack: ["Next.js", "MongoDB"],
  },
  {
    projectName: "Personal Book Manager",
    image: "",
    url: "https://example.com",
    dateRange: "2026",
    for: "Assignment",
    techStack: ["Next.js", "MongoDB"],
  },
];

describe("filterProject", () => {
  it("matches all projects for All and Top Six", () => {
    assert.equal(sampleProjects.filter((p) => filterProject(p, "All")).length, 5);
    assert.equal(sampleProjects.filter((p) => filterProject(p, "Top Six")).length, 5);
  });

  it("matches organization categories", () => {
    assert.deepEqual(
      sampleProjects.filter((p) => filterProject(p, "IIT Bombay")).map((p) => p.projectName),
      ["Project Udaan"]
    );
    assert.deepEqual(
      sampleProjects.filter((p) => filterProject(p, "Excellitude")).map((p) => p.projectName),
      ["InLuna - Advanced Phishing Detection", "SH+ASTRA - Cyber Risk Assessment"]
    );
    assert.deepEqual(
      sampleProjects.filter((p) => filterProject(p, "Research")).map((p) => p.projectName),
      ["Dvimaya - Malware Detection"]
    );
    assert.deepEqual(
      sampleProjects.filter((p) => filterProject(p, "Personal & Tools")).map((p) => p.projectName),
      ["Personal Book Manager"]
    );
  });

  it("matches domain and tech stack categories", () => {
    assert.deepEqual(
      sampleProjects.filter((p) => filterProject(p, "Machine Learning")).map((p) => p.projectName),
      ["Dvimaya - Malware Detection", "Project Udaan"]
    );
    assert.deepEqual(
      sampleProjects.filter((p) => filterProject(p, "Cybersecurity")).map((p) => p.projectName),
      [
        "Dvimaya - Malware Detection",
        "InLuna - Advanced Phishing Detection",
        "SH+ASTRA - Cyber Risk Assessment",
      ]
    );
    assert.deepEqual(
      sampleProjects.filter((p) => filterProject(p, "Full Stack")).map((p) => p.projectName),
      [
        "InLuna - Advanced Phishing Detection",
        "SH+ASTRA - Cyber Risk Assessment",
        "Personal Book Manager",
      ]
    );
  });
});
