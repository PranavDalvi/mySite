import type { ReactNode } from "react";

/**
 * Splits a string on `**bold**` markers and renders matched segments as `<strong>`.
 */
export function renderFormattedText(
  text: string,
  strongClassName = "font-semibold text-ink"
): ReactNode[] {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className={strongClassName}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}
