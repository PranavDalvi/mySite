import type { ReactNode } from "react";

interface CardProps {
  value: string | number;
  label: string;
  description: string;
  tag?: string;
  icon?: ReactNode;
}

const Cards = ({ value, label, description, tag, icon }: CardProps) => {
  return (
    <div className="w-full p-5 sm:p-6 flex flex-col justify-between transperent-card rounded-2xl border border-line/10 hover:border-accent/30 transition-all duration-200 group">
      <div>
        <div className="flex items-center justify-between mb-3">
          {tag && (
            <span className="font-mono text-[10px] tracking-wider uppercase px-2 py-0.5 rounded bg-surface-tint/60 text-accent border border-accent/20">
              {tag}
            </span>
          )}
          {icon && <div className="text-ink-subtle group-hover:text-accent transition-colors">{icon}</div>}
        </div>
        <div className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight mb-1 font-mono">
          {value}
        </div>
        <div className="text-sm font-semibold text-ink-body mb-1">{label}</div>
      </div>
      <p className="text-xs text-ink-subtle leading-relaxed mt-2 pt-2 border-t border-line/5">
        {description}
      </p>
    </div>
  );
};

export default Cards;
