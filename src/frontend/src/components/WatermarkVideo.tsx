import { Play, Sparkles } from "lucide-react";

interface WatermarkVideoProps {
  thumbnail: string;
  title: string;
  duration?: string;
  className?: string;
  onClick?: () => void;
}

export function WatermarkVideo({
  thumbnail,
  title,
  duration,
  className = "",
  onClick,
}: WatermarkVideoProps) {
  return (
    <button
      type="button"
      className={`relative overflow-hidden cursor-pointer group w-full text-left ${className}`}
      onClick={onClick}
      aria-label={`Play ${title}`}
    >
      {/* Thumbnail */}
      <img
        src={thumbnail}
        alt={title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        draggable={false}
      />

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

      {/* Play button */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
          style={{
            background: "rgba(255, 20, 147, 0.9)",
            boxShadow: "0 0 20px rgba(255,20,147,0.6)",
          }}
        >
          <Play size={20} className="text-white fill-white ml-1" />
        </div>
      </div>

      {/* Duration badge */}
      {duration && (
        <div
          className="absolute top-2 right-2 px-2 py-0.5 rounded text-xs font-semibold font-body"
          style={{
            background: "rgba(0,0,0,0.7)",
            color: "rgba(255,255,255,0.95)",
          }}
        >
          {duration}
        </div>
      )}

      {/* Title bar at bottom */}
      <div className="absolute bottom-0 left-0 right-0 px-3 py-2">
        <p
          className="text-white text-xs font-medium font-body truncate"
          style={{ textShadow: "0 1px 3px rgba(0,0,0,0.8)" }}
        >
          {title}
        </p>
      </div>

      {/* Watermark badge - bottom right above title */}
      <div
        className="watermark-overlay absolute bottom-8 right-2"
        aria-hidden="true"
      >
        <div
          className="flex items-center gap-0.5 px-1.5 py-0.5 rounded-full font-display font-semibold"
          style={{
            background: "rgba(0, 0, 0, 0.5)",
            backdropFilter: "blur(4px)",
            border: "1px solid rgba(255,255,255,0.15)",
            color: "rgba(255,255,255,0.9)",
            textShadow: "0 1px 3px rgba(0,0,0,0.8)",
          }}
        >
          <Sparkles size={8} style={{ color: "#FFD700" }} strokeWidth={2.5} />
          <span className="text-[9px] whitespace-nowrap">Poseify AI</span>
        </div>
      </div>
    </button>
  );
}
