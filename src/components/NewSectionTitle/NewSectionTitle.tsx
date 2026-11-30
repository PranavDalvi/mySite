import type { NewSectionTitleProps } from "../../types/NewSectionTitleProps";

export const NewSectionTitle: React.FC<NewSectionTitleProps> = ({
  icon: Icon,
  title,
  className = "",
}) => {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase text-accent-soft bg-surface-tint/40 border border-accent/20 shadow-sm backdrop-blur-md">
        <Icon className="w-3.5 h-3.5 text-accent" />
        <span className="text-[11px] font-mono tracking-widest text-ink-muted">{title}</span>
      </div>
    </div>
  );
};
