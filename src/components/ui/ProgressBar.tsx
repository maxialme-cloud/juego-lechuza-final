interface ProgressBarProps {
  value: number;
  max: number;
  color?: string;
  height?: string;
  glow?: boolean;
}

export function ProgressBar({ value, max, color = 'bg-violet-400', height = 'h-2', glow = false }: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className={`w-full bg-white/10 rounded-full ${height} overflow-hidden`}>
      <div
        className={`${height} ${color} rounded-full transition-all duration-500 ease-out relative`}
        style={{ width: `${pct}%` }}
      >
        {glow && <div className="absolute inset-0 animate-shimmer rounded-full" />}
      </div>
    </div>
  );
}
