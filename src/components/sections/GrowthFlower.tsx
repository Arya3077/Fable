import { PixelBloom, type PixelBloomData } from "@/components/PixelBloom";
import scheduleBloom from "@/data/pixel-blooms/schedule-bloom.json";

export type GrowthStage = 1 | 2 | 3 | 4 | 5;

const STAGE_CONFIG: Record<
  GrowthStage,
  { stemTop: number; leaves: number[]; bud: boolean; bloom: boolean }
> = {
  1: { stemTop: 88, leaves: [94], bud: false, bloom: false },
  2: { stemTop: 70, leaves: [78, 96], bud: false, bloom: false },
  3: { stemTop: 54, leaves: [64, 88], bud: false, bloom: false },
  4: { stemTop: 42, leaves: [54, 82], bud: true, bloom: false },
  5: { stemTop: 56, leaves: [68, 92], bud: false, bloom: true },
};

function LeafPair({ y }: { y: number }) {
  return (
    <g>
      <rect x="26" y={y} width="12" height="8" fill="#83aa31" />
      <rect x="18" y={y - 6} width="10" height="8" fill="#9cbf45" />
      <rect x="22" y={y + 8} width="6" height="5" fill="#6c8521" />
      <rect x="42" y={y + 6} width="12" height="8" fill="#83aa31" />
      <rect x="52" y={y} width="10" height="8" fill="#9cbf45" />
      <rect x="50" y={y + 14} width="6" height="5" fill="#6c8521" />
    </g>
  );
}

export function GrowthFlower({
  stage,
  className = "",
}: {
  stage: GrowthStage;
  className?: string;
}) {
  const config = STAGE_CONFIG[stage];

  return (
    <div
      key={stage}
      aria-hidden="true"
      className={`relative shrink-0 growth-bloom ${className}`}
    >
      <svg
        viewBox="0 0 80 120"
        className="block size-full overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Soil */}
        <rect x="28" y="108" width="24" height="6" fill="#b47d4b" />
        <rect x="32" y="104" width="16" height="4" fill="#6b4438" />

        {/* Stem */}
        <rect
          x="38"
          y={config.stemTop}
          width="4"
          height={108 - config.stemTop}
          fill="#6c8521"
        />

        {/* Leaves grow in as the stages progress */}
        {config.leaves.map((y) => (
          <LeafPair key={y} y={y} />
        ))}

        {/* Closed bud before full bloom */}
        {config.bud && (
          <g>
            <rect x="34" y="32" width="12" height="14" fill="#c44984" />
            <rect x="36" y="26" width="8" height="8" fill="#ffb3d4" />
            <rect x="30" y="38" width="4" height="6" fill="#963767" />
            <rect x="46" y="38" width="4" height="6" fill="#963767" />
          </g>
        )}
      </svg>

      {/* Complete flower at the final phase, using the Figma bloom asset */}
      {config.bloom && (
        <PixelBloom
          data={scheduleBloom as PixelBloomData}
          className="absolute left-[8%] top-0 w-[84%] h-auto"
        />
      )}
    </div>
  );
}
