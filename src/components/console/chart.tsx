import { useMemo } from "react";

export function AreaChart({ data, height = 190 }: { data: number[]; height?: number }) {
  const { path, area, max } = useMemo(() => {
    const max = Math.max(...data) * 1.15;
    const stepX = 100 / (data.length - 1);
    const pts = data.map((v, i) => [i * stepX, 100 - (v / max) * 100] as const);
    const path = pts
      .map(([x, y], i) => {
        if (i === 0) return `M ${x} ${y}`;
        const [px, py] = pts[i - 1];
        const cx = (px + x) / 2;
        return `C ${cx} ${py} ${cx} ${y} ${x} ${y}`;
      })
      .join(" ");
    const area = `${path} L 100 100 L 0 100 Z`;
    return { path, area, max };
  }, [data]);

  const ticks = [0, 25, 50, 75, 100];

  return (
    <div className="relative w-full" style={{ height }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
        <defs>
          <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.14" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
          </linearGradient>
        </defs>
        {ticks.map((t) => (
          <line key={t} x1="0" y1={t} x2="100" y2={t} stroke="hsl(var(--border))" strokeWidth="0.35" vectorEffect="non-scaling-stroke" />
        ))}
        <path d={area} fill="url(#fill)" />
        <path
          d={path}
          fill="none"
          stroke="hsl(var(--primary))"
          strokeWidth="1.6"
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="pointer-events-none absolute inset-y-0 left-0 flex flex-col justify-between py-0 text-[10px] text-muted-foreground">
        <span>{Math.round(max)}</span>
        <span>{Math.round(max / 2)}</span>
        <span>0</span>
      </div>
      <div className="mt-1 flex justify-between text-[10px] text-muted-foreground">
        <span>00:00</span>
        <span>06:00</span>
        <span>12:00</span>
        <span>18:00</span>
        <span>24:00</span>
      </div>
    </div>
  );
}
