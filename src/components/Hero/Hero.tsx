import { ArrowDown, Mail, Check, Copy } from "lucide-react";
import Button from "../Button/Button";
import { useCopyEmail } from "../../hooks/useCopyEmail";
import { resumeProfile } from "../../data/resumeData";
import { scrollToSection } from "../../utils/scroll";

const Hero = () => {
  const { copied, copyEmail } = useCopyEmail(resumeProfile.email);

  return (
    <section className="section-fade mt-10 md:mt-20 py-8 md:py-16 flex flex-col items-center justify-center text-center px-4 w-full">
      <div className="w-full max-w-5xl mx-auto flex flex-col items-center">
        {/* Status indicator pill */}
        <div className="inline-flex items-center justify-center flex-wrap gap-2 px-3.5 py-1.5 rounded-full border border-success/30 bg-success-deep/30 text-xs font-medium text-success shadow-sm backdrop-blur-md mb-6 max-w-full">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-success"></span>
          </span>
          <span className="font-mono text-[10px] sm:text-[11px] tracking-wide uppercase">Available for High-Impact Roles</span>
          <span className="text-ink-faint hidden sm:inline">•</span>
          <span className="text-ink-muted text-[10px] sm:text-[11px]">Mumbai, India</span>
        </div>

        {/* Tagline */}
        <h1 className="text-3xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-ink leading-[1.1] mb-6 max-w-5xl">
          Architecting{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-accent-secondary to-accent-tertiary">
            High-Throughput LLMs
          </span>{" "}
          & Distributed Backends.
        </h1>

        {/* Description */}
        <p className="text-sm sm:text-lg md:text-xl text-ink-muted leading-relaxed max-w-4xl mx-auto mb-8 sm:mb-10">
          Hi, I'm <strong className="text-ink font-semibold">Pranav Dalvi</strong>, a Software Engineer at{" "}
          <span className="text-accent-soft font-medium">IIT Bombay</span> and ex-Full Stack Developer at{" "}
          <span className="text-accent-tertiary font-medium">Excellitude</span>. I specialize in vLLM inference orchestration, real-time WebSockets, and low-latency cloud infrastructure.
        </p>

        {/* CTA Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
          <Button onClick={() => scrollToSection("work")} className="w-full sm:w-auto text-sm px-6 py-3.5 justify-center">
            See My Work <ArrowDown size={16} />
          </Button>
          <Button variant="secondary" onClick={() => scrollToSection("contact")} className="w-full sm:w-auto text-sm px-6 py-3.5 justify-center">
            <Mail size={16} /> Contact Me
          </Button>
          <button
            type="button"
            onClick={copyEmail}
            title="Copy email to clipboard"
            className="w-full sm:w-auto px-5 py-3.5 rounded-xl border border-line/10 bg-surface/80 hover:bg-surface text-ink-muted hover:text-ink transition-all text-xs font-mono inline-flex items-center justify-center gap-1.5 cursor-pointer shadow-sm min-h-[44px]"
          >
            {copied ? (
              <>
                <Check size={14} className="text-success" /> Copied Email
              </>
            ) : (
              <>
                <Copy size={14} className="text-ink-subtle" /> Copy Direct Email
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
