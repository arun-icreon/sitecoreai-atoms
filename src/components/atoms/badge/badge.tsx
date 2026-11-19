import { cn } from "lib/atoms-utils";

import type { BadgeProps } from "./badge.schema";

const toneClasses = {
  neutral: "bg-neutral-100 text-neutral-800",
  info: "bg-blue-100 text-blue-800",
  success: "bg-green-100 text-green-800",
  warning: "bg-amber-100 text-amber-900",
} as const;

function Badge({ text, tone = "neutral", className }: BadgeProps) {
  const value = text?.value;
  if (value === undefined || value === "") {
    return null;
  }

  return (
    <span
      data-slot="badge"
      className={cn(
        "inline-block rounded-full px-3 py-1 text-sm font-medium",
        toneClasses[tone],
        className,
      )}
    >
      {String(value)}
    </span>
  );
}

export { Badge };
