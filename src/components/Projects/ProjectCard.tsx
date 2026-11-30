import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Batch from "../Batch/Batch";
import { techStackIcons } from "../../data/techStackMeta";
import type { Project } from "../../types/project";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const isExternal =
    typeof project.url === "string" &&
    (project.url.startsWith("http://") || project.url.startsWith("https://"));

  const cardClass =
    "group w-full transperent-card rounded-2xl border border-line/10 p-5 flex flex-col hover:border-accent/30 hover:translate-y-[-2px] transition-all duration-200";

  const content = (
    <>
      <div className="rounded-xl overflow-hidden mb-4 border border-line/10 bg-surface-deep/80 relative group-hover:border-accent/30 transition-all">
        <img
          src={project.image}
          alt={project.projectName}
          loading="lazy"
          decoding="async"
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        {project.for && (
          <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider bg-surface-deep/80 text-accent-soft border border-line/10 backdrop-blur-md">
            {project.for}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between mb-1.5">
        <h3 className="text-lg font-bold text-ink group-hover:text-accent-soft transition-colors">
          {project.projectName}
        </h3>
        <span className="text-ink-subtle group-hover:text-accent-soft transition-colors">
          <ArrowUpRight size={18} />
        </span>
      </div>

      <div className="text-xs font-mono text-ink-subtle mb-2.5">
        {project.dateRange}
      </div>

      <p className="text-ink-muted text-xs sm:text-sm leading-relaxed mb-4 flex-1">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-1.5 mt-auto pt-3 border-t border-line/5">
        {project.techStack?.map((t) => {
          const meta = techStackIcons[t];
          return (
            <Batch
              key={project.projectName + t}
              title={t}
              icon={meta?.icon}
              backgroundColor={meta?.color}
            />
          );
        })}
      </div>
    </>
  );

  if (isExternal) {
    return (
      <a
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        className={cardClass}
      >
        {content}
      </a>
    );
  }

  return (
    <Link to={project.url || "#"} className={cardClass}>
      {content}
    </Link>
  );
}
