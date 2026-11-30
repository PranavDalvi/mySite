import { useState, useMemo } from "react";
import { NewSectionTitle } from "../NewSectionTitle/NewSectionTitle";
import { PanelsTopLeft, GraduationCap, Briefcase, BookOpen, User } from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "../../data/projects";
import ProjectCard from "./ProjectCard";
import { filterProject } from "../../utils/projectFilter";

const ORG_FILTERS = [
  { id: "Top Six", label: "Top Six", icon: PanelsTopLeft },
  { id: "IIT Bombay", label: "IIT Bombay", icon: GraduationCap },
  { id: "Excellitude", label: "Excellitude", icon: Briefcase },
  { id: "Research", label: "Research", icon: BookOpen },
  { id: "Personal", label: "Personal & Tools", icon: User },
] as const;

export default function Projects() {
  const [selectedOrg, setSelectedOrg] = useState<string>("Top Six");

  const filteredProjects = useMemo(() => {
    if (selectedOrg === "Top Six") {
      return projects.slice(0, 6);
    }
    return projects.filter((p) => filterProject(p, selectedOrg));
  }, [selectedOrg]);

  return (
    <div className="mt-14 md:mt-24">
      <NewSectionTitle
        className="mb-4"
        icon={PanelsTopLeft}
        title="Featured Systems & Projects"
      />

      <div className="text-center mb-8 md:mb-10">
        <h2 className="text-2xl md:text-4xl font-extrabold text-ink tracking-tight">
          Production Work & Research
        </h2>
        <p className="text-sm md:text-base text-ink-subtle max-w-xl mx-auto mt-2">
          Filter by organization, enterprise engineering, research publications, or open source tools.
        </p>
      </div>

      {/* Organization Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-10 px-4">
        {ORG_FILTERS.map((tab) => {
          const active = selectedOrg === tab.id;
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              onClick={() => setSelectedOrg(tab.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-mono transition-all duration-200 cursor-pointer ${
                active
                  ? "bg-accent text-on-accent font-bold shadow-md scale-[1.02]"
                  : "bg-surface/80 text-ink-muted hover:text-ink hover:border-line/20 border border-line/10"
              }`}
            >
              <Icon size={14} className={active ? "text-on-accent" : "text-accent"} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Project Grid */}
      <div className="px-4 md:px-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        {filteredProjects.map((p) => (
          <ProjectCard key={p.projectName} project={p} />
        ))}
      </div>

      <div className="px-4 mt-8 flex justify-center">
        <Link
          to={"/projects"}
          className="px-5 py-2.5 bg-surface hover:bg-surface/80 text-ink-body hover:text-ink border border-line/10 hover:border-accent/30 rounded-xl font-medium text-sm transition-all shadow-sm inline-flex items-center gap-2"
        >
          View all {projects.length} projects archive &rarr;
        </Link>
      </div>
    </div>
  );
}
