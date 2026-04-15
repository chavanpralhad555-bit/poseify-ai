import { Badge } from "@/components/ui/badge";
import { WatermarkImage } from "./WatermarkImage";

interface PoseCardProps {
  image: string;
  title: string;
  category: string;
  tags?: string[];
  onClick?: () => void;
  className?: string;
}

export function PoseCard({
  image,
  title,
  category,
  tags = [],
  onClick,
  className = "",
}: PoseCardProps) {
  return (
    <button
      type="button"
      className={`group relative rounded-2xl overflow-hidden cursor-pointer card-hover bg-card border border-border w-full text-left ${className}`}
      onClick={onClick}
      aria-label={title}
    >
      <div className="aspect-[4/5]">
        <WatermarkImage
          src={image}
          alt={title}
          className="w-full h-full"
          size="sm"
        />
      </div>

      {/* Category badge */}
      <div className="absolute top-2 left-2">
        <Badge
          className="text-[10px] font-semibold px-2 py-0.5 border-0"
          style={{
            background: "rgba(255,20,147,0.85)",
            color: "#fff",
            backdropFilter: "blur(4px)",
          }}
        >
          {category}
        </Badge>
      </div>

      {/* Info overlay */}
      <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/75 to-transparent">
        <p
          className="text-white text-sm font-semibold font-display truncate"
          style={{ textShadow: "0 1px 4px rgba(0,0,0,0.8)" }}
        >
          {title}
        </p>
        {tags.length > 0 && (
          <div className="flex gap-1 mt-1 flex-wrap">
            {tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="text-[9px] text-white/80 bg-white/10 px-1.5 py-0.5 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </button>
  );
}
