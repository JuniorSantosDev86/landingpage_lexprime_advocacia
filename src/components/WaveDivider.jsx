import { WAVE_COLORS } from "../constants/waveColors";

function WaveSVG({ color, className = "" }) {
  return (
    <svg
      className={`block h-full w-1/2 ${className}`.trim()}
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M0 144L60 154.7C120 165 240 186 360 186.7C480 187 600 166 720 138.7C840 112 960 80 1080 80C1200 80 1320 112 1380 128L1440 144V320H1380C1320 320 1200 320 1080 320C960 320 840 320 720 320C600 320 480 320 360 320C240 320 120 320 60 320H0Z"
        fill={color}
        fillOpacity="1"
      />
    </svg>
  );
}

export function WaveDivider({ className = "", colors = WAVE_COLORS }) {
  const palette = [...colors, ...WAVE_COLORS].slice(0, 3);

  const layers = [
    {
      id: "deep",
      opacityClass: "opacity-60",
      speedClass: "wave-speed-slowest",
      offset: 28,
      delay: -2,
    },
    {
      id: "mid",
      opacityClass: "opacity-80",
      speedClass: "wave-speed-medium",
      offset: 12,
      delay: -4,
    },
    {
      id: "front",
      opacityClass: "opacity-100",
      speedClass: "wave-speed-fast",
      offset: 0,
      delay: 0,
    },
  ];

  return (
    <div
      className={`wave-divider relative h-[160px] w-full overflow-hidden bg-transparent md:h-[220px] ${className}`.trim()}
      role="separator"
      aria-hidden="true"
    >
      {layers.map((layer, index) => (
        <div
          key={layer.id}
          className={`pointer-events-none absolute inset-0 ${layer.opacityClass}`}
          style={{
            transform: `translateY(${layer.offset}px)`,
          }}
        >
          <div
            className={`wave-strip ${layer.speedClass}`}
            style={{ animationDelay: `${layer.delay}s` }}
          >
            <WaveSVG color={palette[index]} />
            <WaveSVG color={palette[index]} />
          </div>
        </div>
      ))}
    </div>
  );
}
