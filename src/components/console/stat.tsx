import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Stat({
  label,
  value,
  unit,
  hint,
  className,
  children,
}: {
  label: string;
  value: ReactNode;
  unit?: string;
  hint?: ReactNode;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <div className={cn("min-w-0 px-4 py-3", className)}>
      <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
        {label}
        {children}
      </div>
      <div className="tabular mt-1.5 font-mono text-[17px] font-medium leading-tight tracking-tight">
        {value}
        {unit && <span className="ml-0.5 font-sans text-[11px] font-normal text-muted-foreground">{unit}</span>}
      </div>
      {hint && <div className="mt-1 truncate text-[10.5px] text-muted-foreground">{hint}</div>}
    </div>
  );
}

export function StatRow({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-cols-2 divide-x divide-y overflow-hidden rounded-xl border bg-card sm:grid-cols-3 lg:grid-cols-6 lg:divide-y-0">
      {children}
    </div>
  );
}
