import { useEffect } from "react";
import { X, Download, Sparkles, ExternalLink } from "lucide-react";
import ResumeDocument from "./ResumeDocument";
import { Link } from "react-router-dom";
import { printResumeDocument } from "../../utils/printResume";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal = ({ isOpen, onClose }: ResumeModalProps) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-6 bg-surface-deep/80 backdrop-blur-md animate-fadeIn">
      {/* Modal Container */}
      <div className="relative w-full max-w-5xl h-[92vh] flex flex-col bg-surface border border-line/10 rounded-2xl shadow-2xl overflow-hidden">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-line/10 bg-surface-deep/90">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 rounded-lg bg-surface border border-line/10 text-accent">
              <Sparkles size={16} />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-ink leading-tight flex items-center gap-2">
                Live Resume Builder
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-surface-tint/80 text-accent-soft border border-accent/20">
                  ATS Standard
                </span>
              </h2>
              <p className="text-xs text-ink-subtle">
                Generated dynamically from portfolio state
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={printResumeDocument}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-accent to-accent-secondary text-on-accent hover:from-accent-hover hover:to-accent-secondary-hover transition-all cursor-pointer shadow-sm"
            >
              <Download size={14} /> Download PDF
            </button>

            <Link
              to="/resume"
              onClick={onClose}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono text-ink-muted hover:text-ink border border-line/10 hover:bg-line/5 transition-all"
            >
              <ExternalLink size={12} /> Full Page
            </Link>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="p-2 rounded-xl text-ink-subtle hover:text-ink hover:bg-line/10 transition-colors"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Resume Document Viewer */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-surface-deep/90">
          <ResumeDocument />
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;
