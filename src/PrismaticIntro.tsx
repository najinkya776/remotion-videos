import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type Props = {
  title: string;
  tagline: string;
};

// Colors of the refracted spectrum that fans out of the prism.
const SPECTRUM = [
  "#ff3b3b", // red
  "#ff9d2e", // orange
  "#ffe14d", // yellow
  "#4dff88", // green
  "#36c5ff", // cyan
  "#5a7bff", // blue
  "#b35aff", // violet
];

export const PrismaticIntro: React.FC<Props> = ({ title, tagline }) => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // Master entrance spring for the prism.
  const prismIn = spring({ frame, fps, config: { damping: 200 } });
  const prismScale = interpolate(prismIn, [0, 1], [0.6, 1]);
  const prismRotate = interpolate(frame, [0, 150], [-8, 8]);

  // The incoming white beam grows first, then the spectrum fans out.
  const beamGrow = interpolate(frame, [10, 40], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fanProgress = interpolate(frame, [35, 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Title + tagline entrances.
  const titleIn = spring({ frame: frame - 55, fps, config: { damping: 200 } });
  const titleY = interpolate(titleIn, [0, 1], [40, 0]);
  const taglineIn = spring({ frame: frame - 75, fps, config: { damping: 200 } });

  const cx = width / 2;
  const cy = height / 2;

  return (
    <AbsoluteFill style={{ backgroundColor: "#08080c" }}>
      {/* Soft ambient glow behind everything */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(90,123,255,0.14), transparent 55%)",
        }}
      />

      {/* The refracted spectrum, fanning out to the right of the prism */}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        {SPECTRUM.map((color, i) => {
          const spread = (i - (SPECTRUM.length - 1) / 2) * 7; // degrees
          const angle = spread * fanProgress;
          const length = interpolate(fanProgress, [0, 1], [0, width * 0.55]);
          return (
            <div
              key={color}
              style={{
                position: "absolute",
                left: cx + 30,
                top: cy,
                width: length,
                height: 10,
                borderRadius: 8,
                transformOrigin: "0% 50%",
                transform: `rotate(${angle}deg)`,
                background: `linear-gradient(90deg, ${color}, transparent)`,
                filter: "blur(4px)",
                opacity: 0.85 * fanProgress,
              }}
            />
          );
        })}
      </AbsoluteFill>

      {/* Incoming white light beam from the left into the prism */}
      <div
        style={{
          position: "absolute",
          left: cx - width * 0.45,
          top: cy - 3,
          width: width * 0.45 * beamGrow,
          height: 6,
          borderRadius: 6,
          background: "linear-gradient(90deg, transparent, #ffffff)",
          filter: "blur(2px)",
          opacity: 0.9 * beamGrow,
        }}
      />

      {/* The prism itself: a glassy triangle with an orange accent outline */}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            width: 0,
            height: 0,
            transform: `scale(${prismScale}) rotate(${prismRotate}deg)`,
            borderLeft: "70px solid transparent",
            borderRight: "70px solid transparent",
            borderBottom: "120px solid rgba(255,255,255,0.06)",
            filter: "drop-shadow(0 0 1px #ff9d2e)",
            position: "relative",
          }}
        >
          {/* Thin accent edge to match the dark + orange-line aesthetic */}
          <div
            style={{
              position: "absolute",
              left: -70,
              top: 0,
              width: 0,
              height: 0,
              borderLeft: "70px solid transparent",
              borderRight: "70px solid transparent",
              borderBottom: "120px solid transparent",
              boxSizing: "border-box",
            }}
          />
        </div>
      </AbsoluteFill>

      {/* Title + tagline, lower-center */}
      <AbsoluteFill
        style={{
          alignItems: "center",
          justifyContent: "flex-end",
          paddingBottom: height * 0.16,
        }}
      >
        <div
          style={{
            transform: `translateY(${titleY}px)`,
            opacity: titleIn,
            fontFamily: "Arial, Helvetica, sans-serif",
            fontWeight: 800,
            fontSize: 96,
            letterSpacing: 2,
            color: "#ffffff",
            textShadow: "0 0 30px rgba(90,123,255,0.5)",
          }}
        >
          {title}
        </div>
        <div
          style={{
            marginTop: 18,
            opacity: taglineIn,
            fontFamily: "Arial, Helvetica, sans-serif",
            fontWeight: 400,
            fontSize: 34,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#ff9d2e",
          }}
        >
          {tagline}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
