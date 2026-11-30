import type { Experience } from "../../types/experience";
import { renderFormattedText } from "../../utils/formatText";

export const TimelineItem = ({
  role,
  dateRange,
  responsibilities,
  company,
  location,
  projectName,
}: Experience) => {
  return (
    <div className="transperent-card p-5 md:p-7 rounded-2xl border border-line/10 hover:border-accent/30 transition-all duration-200">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-2">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-lg md:text-xl font-bold text-ink">
            {role}
          </h3>
          <span className="text-ink-subtle font-normal">@</span>
          <span className="font-semibold text-accent-soft">
            {company}
          </span>
        </div>
        <div className="text-xs font-mono text-ink-subtle whitespace-nowrap">
          {dateRange} {location && `• ${location}`}
        </div>
      </div>

        {/* Project Tag on Dedicated Second Line */}
        {projectName && (
          <div className="flex items-center mb-3">
            <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-surface-tint/60 text-accent border border-accent/20">
              {projectName}
            </span>
          </div>
        )}

      <ul className="mt-4 space-y-2 text-xs sm:text-sm text-ink-muted leading-relaxed list-disc ml-4">
        {responsibilities.map((task, i) => (
          <li key={i} className="pl-1">
            {renderFormattedText(task)}
          </li>
        ))}
      </ul>
    </div>
  );
};
