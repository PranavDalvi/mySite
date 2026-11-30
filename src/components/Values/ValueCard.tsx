import type { ReactNode } from "react";

interface ValueCardProps {
  icon: ReactNode;
  tag: string;
  title: string;
  description: string;
}

const ValueCard = ({ icon, tag, title, description }: ValueCardProps) => {
  return (
    <div className="w-full h-full p-6 flex flex-col justify-between transperent-card rounded-2xl border border-line/10 hover:border-accent/30 transition-all duration-200 group">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="p-2.5 rounded-xl bg-surface/90 border border-line/10 text-accent group-hover:text-accent-soft group-hover:border-accent/30 transition-all">
            {icon}
          </div>
          <span className="font-mono text-[10px] tracking-wider uppercase px-2 py-0.5 rounded bg-surface text-ink-subtle border border-line/5">
            {tag}
          </span>
        </div>
        <h3 className="font-bold text-lg md:text-xl text-ink mb-2 tracking-tight">
          {title}
        </h3>
        <p className="text-sm text-ink-muted leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};

export default ValueCard;
