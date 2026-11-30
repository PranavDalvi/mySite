import type { MouseEvent } from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { scrollToSection } from "../../utils/scroll";

export const Footer = () => {
  const navigate = useNavigate();

  const handleContactClick = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (!scrollToSection("contact")) {
      navigate("/?section=contact");
    }
  };

  return (
    <footer className="w-full mt-20 pt-8 pb-10 border-t border-line/10 flex flex-col md:flex-row items-center justify-between gap-4 px-4 md:px-2 text-xs text-ink-subtle">
      <div className="flex items-center gap-2">
        <span className="font-mono font-bold text-ink">PD</span>
        <span>•</span>
        <span>Pranav Dalvi — Software Engineer</span>
      </div>

      <div className="flex items-center gap-3">
        <a
          target="_blank"
          href="https://www.linkedin.com/in/pranav-dalvi-03947a207"
          rel="noopener noreferrer"
          aria-label="Open LinkedIn profile in a new tab"
          className="p-2.5 rounded-xl bg-surface border border-line/10 hover:border-accent/40 text-ink-muted hover:text-ink transition-all flex items-center justify-center min-w-[40px] min-h-[40px]"
        >
          <Linkedin size={18} />
        </a>
        <a
          target="_blank"
          href="https://github.com/PranavDalvi"
          rel="noopener noreferrer"
          aria-label="Open GitHub profile in a new tab"
          className="p-2.5 rounded-xl bg-surface border border-line/10 hover:border-accent/40 text-ink-muted hover:text-ink transition-all flex items-center justify-center min-w-[40px] min-h-[40px]"
        >
          <Github size={18} />
        </a>
        <a
          href="#contact"
          onClick={handleContactClick}
          aria-label="Go to Contact form"
          className="p-2.5 rounded-xl bg-surface border border-line/10 hover:border-accent/40 text-ink-muted hover:text-ink transition-all flex items-center justify-center min-w-[40px] min-h-[40px]"
        >
          <Mail size={18} />
        </a>
      </div>

      <div className="font-mono text-[11px] text-ink-faint">
        &copy; {new Date().getFullYear()} All rights reserved.
      </div>
    </footer>
  );
};
