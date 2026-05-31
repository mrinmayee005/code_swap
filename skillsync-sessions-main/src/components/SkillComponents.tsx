import { Star } from "lucide-react";

interface SkillBadgeProps {
  skill: string;
  variant?: "offered" | "wanted" | "matched";
}

export function SkillBadge({ skill, variant = "offered" }: SkillBadgeProps) {
  const styles = {
    offered: "bg-primary/10 text-primary border-primary/20",
    wanted: "bg-neon-purple/10 text-neon-purple border-neon-purple/20",
    matched: "bg-neon-green/10 text-neon-green border-neon-green/20 glow-primary",
  };
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium font-mono ${styles[variant]}`}>
      {skill}
    </span>
  );
}

interface RatingStarsProps {
  rating: number;
  size?: "sm" | "md";
}

export function RatingStars({ rating, size = "sm" }: RatingStarsProps) {
  const s = size === "sm" ? "h-3.5 w-3.5" : "h-5 w-5";
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`${s} ${i <= Math.round(rating) ? "fill-neon-orange text-neon-orange" : "text-muted-foreground/30"}`}
        />
      ))}
      <span className="ml-1 text-xs text-muted-foreground">{rating.toFixed(1)}</span>
    </div>
  );
}

interface ProgressBarProps {
  skill: string;
  progress: number;
  color: string;
}

export function ProgressBar({ skill, progress }: ProgressBarProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium font-mono">{skill}</span>
        <span className="text-xs text-muted-foreground">{progress}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full rounded-full bg-primary transition-all duration-700"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
