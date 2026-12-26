import type { CSSProperties, SVGProps } from "react";

export type PixelBloomData = {
  w: number;
  h: number;
  cw: number;
  ch: number;
  layers: { fill: string; cells: number[][] }[];
  twinkles: number[][];
};

// slight overlap hides hairline anti-aliasing seams between neighbouring pixels
const SEAM = 0.06;

/**
 * Renders a pixel-art bloom inline and makes a few random pixels softly twinkle.
 * Data comes from `node scripts/pixelize-bloom.mjs <svg-name>`.
 */
export function PixelBloom({
  data,
  className,
  twinkle = true,
  ...rest
}: { data: PixelBloomData; twinkle?: boolean } & Omit<SVGProps<SVGSVGElement>, "viewBox">) {
  const { w, h, cw, ch, layers, twinkles } = data;
  return (
    <svg
      aria-hidden="true"
      data-twinkle={twinkle ? "" : undefined}
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="xMidYMid meet"
      shapeRendering="crispEdges"
      className={className}
      {...rest}
    >
      {layers.map((layer, i) => (
        <path
          key={`${layer.fill}-${i}`}
          fill={layer.fill}
          d={layer.cells.map(([x, y]) => `M${x} ${y}h${cw + SEAM}v${ch + SEAM}h${-cw - SEAM}z`).join("")}
        />
      ))}
      {twinkle && twinkles.map(([x, y, delay, dur, tone], i) => (
        <rect
          key={`${x}-${y}-${i}`}
          className={tone === 1 ? "pixel-dim" : "pixel-twinkle"}
          x={x}
          y={y}
          width={cw}
          height={ch}
          fill={tone === 1 ? "#000" : "#fff"}
          style={{ animationDelay: `${delay}s`, animationDuration: `${dur}s` } as CSSProperties}
        />
      ))}
    </svg>
  );
}
