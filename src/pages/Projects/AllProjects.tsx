import { useState, useMemo } from "react";
import { projects } from "../../data/projects";
import ProjectHeader from "../../components/ProjectHeader/ProjectHeader";
import { Footer } from "../../components/Footer/Footer";
import ProjectCard from "../../components/Projects/ProjectCard";
import { filterProject } from "../../utils/projectFilter";

const CATEGORIES = [
  "All",
  "IIT Bombay",
  "Excellitude",
  "Research",
  "Personal & Tools",
  "Machine Learning",
  "Cybersecurity",
  "Full Stack",
] as const;

export default function AllProjects() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => filterProject(p, selectedCategory));
  }, [selectedCategory]);

  return (
    <div className="min-h-screen flex flex-col">
      <ProjectHeader title="All Projects & Systems" backTo="/" />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-3 text-ink tracking-tight">
            Work & Architecture Archive
          </h1>
          <p className="text-ink-subtle text-sm md:text-base">
            A comprehensive collection of production systems, research papers, and web applications.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all duration-200 cursor-pointer ${
                  active
                    ? "bg-accent text-on-accent font-bold shadow-md scale-[1.02]"
                    : "bg-surface/80 text-ink-muted hover:text-ink hover:border-line/20 border border-line/10"
                }`}
              >
                <span>{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filteredProjects.map((p) => (
            <ProjectCard key={p.projectName} project={p} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
