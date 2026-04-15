import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";
import { WatermarkVideo } from "./WatermarkVideo";

interface VideoCardProps {
  thumbnail: string;
  title: string;
  style: string;
  duration?: string;
  rating?: number;
  isPremium?: boolean;
  onClick?: () => void;
  className?: string;
}

export function VideoCard({
  thumbnail,
  title,
  style,
  duration,
  rating,
  isPremium = false,
  onClick,
  className = "",
}: VideoCardProps) {
  return (
    <div
      className={`group rounded-2xl overflow-hidden card-hover bg-card border border-border ${className}`}
    >
      <div className="aspect-video">
        <WatermarkVideo
          thumbnail={thumbnail}
          title={title}
          duration={duration}
          onClick={onClick}
          className="w-full h-full"
        />
      </div>
      <div className="p-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="text-sm font-semibold font-display text-foreground truncate">
              {title}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">{style}</p>
          </div>
          {isPremium && (
            <Badge
              className="text-[10px] shrink-0 border-0 px-2"
              style={{
                background: "linear-gradient(135deg, #FFD700, #FFA500)",
                color: "#1a1a1a",
              }}
            >
              PRO
            </Badge>
          )}
        </div>
        {rating !== undefined && (
          <div className="flex items-center gap-1 mt-2">
            {(["1", "2", "3", "4", "5"] as const).map((n, i) => (
              <Star
                key={n}
                size={10}
                style={{ color: i < Math.round(rating) ? "#FFD700" : "#ccc" }}
                className={i < Math.round(rating) ? "fill-current" : ""}
              />
            ))}
            <span className="text-[10px] text-muted-foreground ml-0.5">
              {rating.toFixed(1)}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
