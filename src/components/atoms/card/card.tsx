import type { ReactNode } from "react";

import { cn } from "lib/atoms-utils";

import type { CardProps } from "./card.schema";

function Card({ title, className, children }: CardProps & { children?: ReactNode }) {
  const heading = title?.value;

  return (
    <div data-slot="card" className={cn("rounded-lg border p-4", className)}>
      {heading ? <h3 className="mb-2 font-semibold">{String(heading)}</h3> : null}
      {children}
    </div>
  );
}

export { Card };
