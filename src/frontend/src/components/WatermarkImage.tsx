import { Sparkles } from "lucide-react";

interface WatermarkImageProps {
  src: string;
  alt: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

const sizeConfig = {
  sm: {
    text: "text-[9px]",
    icon: 8,
    padding: "px-1.5 py-0.5",
    gap: "gap-0.5",
    margin: "m-1.5",
  },
  md: {
    text: "text-[11px]",
    icon: 10,
    padding: "px-2 py-1",
    gap: "gap-1",
    margin: "m-2",
  },
  lg: {
    text: "text-xs",
    icon: 12,
    padding: "px-2.5 py-1.5",
    gap: "gap-1",
    margin: "m-3",
  },
};

export function WatermarkImage({
  src,
  alt,
  className = "",
  size = "md",
}: WatermarkImageProps) {
  const s = sizeConfig[size];

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
        draggable={false}
      />
      {/* Watermark badge */}
      <div
        className={`watermark-overlay absolute bottom-0 right-0 ${s.margin}`}
        aria-hidden="true"
      >
        <div
          className={`flex items-center ${s.gap} ${s.padding} rounded-full font-display font-semibold tracking-wide`}
          style={{
            background: "rgba(0, 0, 0, 0.45)",
            backdropFilter: "blur(4px)",
            border: "1px solid rgba(255,255,255,0.2)",
            color: "rgba(255,255,255,0.92)",
            textShadow: "0 1px 3px rgba(0,0,0,0.8)",
            letterSpacing: "0.04em",
          }}
        >
          <Sparkles
            size={s.icon}
            style={{ color: "#FFD700", flexShrink: 0 }}
            strokeWidth={2.5}
          />
          <span className={`${s.text} whitespace-nowrap`}>Poseify AI</span>
        </div>
      </div>
    </div>
  );
}
