
import type {
  CompetencyAxis,
  CompetencyRatings,
} from "@/data/about/types";

interface CompetencyRadarProps {
  axes: CompetencyAxis[];
  ratings: CompetencyRatings;
  maxValue?: number;
  className?: string;
}

const VIEW_WIDTH = 440;
const VIEW_HEIGHT = 400;

const CENTER_X = 220;
const CENTER_Y = 190;

const RADAR_RADIUS = 112;
const LABEL_RADIUS = 151;

const DEFAULT_MAX_VALUE = 5;

function polarToCartesian(
  centerX: number,
  centerY: number,
  radius: number,
  angle: number
) {
  const radians = (angle * Math.PI) / 180;

  return {
    x: centerX + Math.cos(radians) * radius,
    y: centerY + Math.sin(radians) * radius,
  };
}

function createPolygon(
  count: number,
  radius: number,
  centerX = CENTER_X,
  centerY = CENTER_Y
) {
  return Array.from({ length: count }, (_, index) => {
    const angle = -90 + (360 / count) * index;

    return polarToCartesian(
      centerX,
      centerY,
      radius,
      angle
    );
  });
}

function polygonPoints(
  points: { x: number; y: number }[]
) {
  return points
    .map((point) => `${point.x},${point.y}`)
    .join(" ");
}

export default function CompetencyRadar({
  axes,
  ratings,
  maxValue = DEFAULT_MAX_VALUE,
  className = "",
}: CompetencyRadarProps) {
  const axisCount = axes.length;

  const isComplete =
    axisCount === 8 &&
    axes.every((axis) => {
      const value = ratings[axis.id];

      return (
        typeof value === "number" &&
        Number.isFinite(value) &&
        value >= 1 &&
        value <= maxValue
      );
    });

  const gridLevels = Array.from(
    { length: maxValue },
    (_, index) => index + 1
  );

  const axisPoints = axes.map((_, index) => {
    const angle = -90 + (360 / axisCount) * index;

    return polarToCartesian(
      CENTER_X,
      CENTER_Y,
      RADAR_RADIUS,
      angle
    );
  });

  const labelPoints = axes.map((_, index) => {
    const angle = -90 + (360 / axisCount) * index;

    return polarToCartesian(
      CENTER_X,
      CENTER_Y,
      LABEL_RADIUS,
      angle
    );
  });

  const valuePoints = axes.map((axis, index) => {
    const value = ratings[axis.id];

    const normalized =
      typeof value === "number"
        ? Math.max(0, Math.min(value, maxValue))
        : 0;

    const angle = -90 + (360 / axisCount) * index;

    return polarToCartesian(
      CENTER_X,
      CENTER_Y,
      (RADAR_RADIUS * normalized) / maxValue,
      angle
    );
  });

  if (axisCount === 0) return null;

  return (
    <div
      className={`relative mx-auto w-full max-w-[440px] ${className}`}
    >
      <svg
        viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label={
          isComplete
            ? "Gráfico radar de competências com oito eixos"
            : "Gráfico radar de competências aguardando avaliação"
        }
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient
            id="radar-fill-gradient"
            cx="50%"
            cy="50%"
            r="65%"
          >
            <stop
              offset="0%"
              stopColor="#D99A42"
              stopOpacity="0.32"
            />

            <stop
              offset="100%"
              stopColor="#D99A42"
              stopOpacity="0.08"
            />
          </radialGradient>

          <filter
            id="radar-glow"
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feGaussianBlur
              stdDeviation="3"
              result="blur"
            />

            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* =================================================
            REFERENCE GRID
            ================================================= */}

        {gridLevels.map((level) => {
          const points = createPolygon(
            axisCount,
            (RADAR_RADIUS * level) / maxValue
          );

          return (
            <polygon
              key={level}
              points={polygonPoints(points)}
              fill="none"
              stroke="#D99A42"
              strokeOpacity={level === maxValue ? 0.65 : 0.19}
              strokeWidth={level === maxValue ? 1.2 : 0.7}
              strokeDasharray={
                level === maxValue ? undefined : "3 5"
              }
            />
          );
        })}

        {/* =================================================
            RADIAL AXES
            ================================================= */}

        {axisPoints.map((point, index) => (
          <g key={axes[index].id}>
            <line
              x1={CENTER_X}
              y1={CENTER_Y}
              x2={point.x}
              y2={point.y}
              stroke="#D99A42"
              strokeOpacity="0.35"
              strokeWidth="0.8"
            />

            <circle
              cx={point.x}
              cy={point.y}
              r="2.2"
              fill="#D99A42"
              fillOpacity="0.85"
            />
          </g>
        ))}

        {/* =================================================
            RADAR DATA
            ================================================= */}

        {isComplete && (
          <g>
            <polygon
              points={polygonPoints(valuePoints)}
              fill="url(#radar-fill-gradient)"
              stroke="#D99A42"
              strokeWidth="2"
              strokeLinejoin="round"
              filter="url(#radar-glow)"
            />

            {valuePoints.map((point, index) => (
              <g key={axes[index].id}>
                <circle
                  cx={point.x}
                  cy={point.y}
                  r="5"
                  fill="#08090A"
                  stroke="#E9B766"
                  strokeWidth="1.5"
                />

                <circle
                  cx={point.x}
                  cy={point.y}
                  r="2"
                  fill="#E9B766"
                />
              </g>
            ))}
          </g>
        )}

        {/* =================================================
            CENTER MARKER
            ================================================= */}

        <circle
          cx={CENTER_X}
          cy={CENTER_Y}
          r="4"
          fill="#D99A42"
        />

        <circle
          cx={CENTER_X}
          cy={CENTER_Y}
          r="9"
          fill="none"
          stroke="#D99A42"
          strokeOpacity="0.45"
          strokeWidth="0.8"
        />

        {/* =================================================
            AXIS LABELS
            ================================================= */}

        {axes.map((axis, index) => {
          const point = labelPoints[index];

          const deltaX = point.x - CENTER_X;

          const anchor =
            Math.abs(deltaX) < 12
              ? "middle"
              : deltaX > 0
                ? "start"
                : "end";

          return (
            <g key={axis.id}>
              <text
                x={point.x}
                y={point.y}
                textAnchor={anchor}
                dominantBaseline="middle"
                fill="#D8D2C5"
                fillOpacity="0.75"
                fontSize="10"
                fontFamily="monospace"
                letterSpacing="1"
              >
                {axis.shortLabel}
              </text>
            </g>
          );
        })}

        {/* =================================================
            SCALE REFERENCE
            ================================================= */}

        <text
          x={CENTER_X}
          y="374"
          textAnchor="middle"
          fill="#78817D"
          fontSize="8"
          fontFamily="monospace"
          letterSpacing="2"
        >
          SCALE / 01 — {String(maxValue).padStart(2, "0")}
        </text>
      </svg>

      {/* ASSESSMENT STATUS */}
      {!isComplete && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="mt-[-8px] font-mono text-[9px] tracking-[0.2em] text-industrial-amber/75">
            ASSESSMENT
          </span>

          <span className="mt-1 font-mono text-[8px] tracking-widest text-machine-grey/70">
            PENDING
          </span>
        </div>
      )}
    </div>
  );
}
