import React from "react";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ThemeToggle from "../ThemeToggle/ThemeToggle";

interface ProjectHeaderProps {
  title: string;
  url?: string;
  backTo?: string;
}

const ProjectHeader: React.FC<ProjectHeaderProps> = ({
  title,
  url,
  backTo = "/",
}) => {
  const navigate = useNavigate();

  const handleGoBack = () => {
    const historyIdx = (window.history.state as { idx?: number } | null)?.idx ?? 0;
    if (historyIdx > 0) {
      navigate(-1);
      return;
    }

    navigate(backTo, { replace: true });
  };

  return (
    <header className="sticky top-4 z-40 px-2 md:px-0 mb-6">
      <div className="transperent-card rounded-2xl p-3 flex items-center justify-between border border-line shadow-xl backdrop-blur-xl">
        <button
          type="button"
          onClick={handleGoBack}
          aria-label="Go back"
          className="inline-flex items-center justify-center p-2 text-ink-muted bg-surface border border-line hover:border-accent/50 hover:text-ink rounded-xl transition-all cursor-pointer text-xs font-medium gap-1.5"
        >
          <ArrowLeft size={16} />
          <span className="hidden sm:inline">Back</span>
        </button>

        <h1 className="text-center text-base md:text-lg font-bold text-ink tracking-tight px-3">
          {title}
        </h1>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {url && (
            <a
              className="inline-flex items-center justify-center p-2 text-ink-muted bg-surface border border-line hover:border-accent/50 hover:text-ink rounded-xl transition-all text-xs font-medium gap-1.5"
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${title} external link (opens in a new tab)`}
            >
              <span className="hidden sm:inline">Open Link</span>
              <ExternalLink size={14} className="text-accent" />
            </a>
          )}
        </div>
      </div>
    </header>
  );
};

export default ProjectHeader;
