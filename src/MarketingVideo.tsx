import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Series,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

// ---- Shared palette ----
const BG = "#08080c";
const ACCENT = "#ff9d2e"; // orange highlight
const SPECTRUM = [
  "#ff3b3b",
  "#ff9d2e",
  "#ffe14d",
  "#4dff88",
  "#36c5ff",
  "#5a7bff",
  "#b35aff",
];
const FONT = "Arial, Helvetica, sans-serif";

// Fade a whole scene in and out (frame is local to each Series.Sequence).
const useSceneOpacity = (duration: number, fade = 12) => {
  const frame = useCurrentFrame();
  return interpolate(
    frame,
    [0, fade, duration - fade, duration],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
};

// ---------- Continuous animated background ----------
const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const x1 = interpolate(frame, [0, 540], [35, 65]);
  const x2 = interpolate(frame, [0, 540], [70, 40]);
  const shimmer = interpolate(frame % 120, [0, 60, 120], [0.35, 0.7, 0.35]);

  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${x1}% 30%, rgba(90,123,255,0.18), transparent 50%)`,
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${x2}% 75%, rgba(179,90,255,0.14), transparent 55%)`,
        }}
      />
      {/* Thin spectrum accent line near the bottom */}
      <div
        style={{
          position: "absolute",
          bottom: 70,
          left: 0,
          width,
          height: 3,
          opacity: shimmer,
          background: `linear-gradient(90deg, transparent, ${SPECTRUM.join(
            ", "
          )}, transparent)`,
          filter: "blur(1px)",
        }}
      />
    </AbsoluteFill>
  );
};

// Reusable centered scene shell.
const Scene: React.FC<{ duration: number; children: React.ReactNode }> = ({
  duration,
  children,
}) => {
  const opacity = useSceneOpacity(duration);
  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        opacity,
        padding: 120,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

// ---------- Scene 1: Hook ----------
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 200 } });
  const scale = interpolate(s, [0, 1], [0.85, 1]);
  return (
    <Scene duration={90}>
      <div style={{ textAlign: "center", transform: `scale(${scale})` }}>
        <div
          style={{
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 110,
            color: "#fff",
            letterSpacing: 1,
            textShadow: "0 0 40px rgba(90,123,255,0.5)",
          }}
        >
          Where Ideas Take Form
        </div>
        <div
          style={{
            marginTop: 24,
            fontFamily: FONT,
            fontSize: 30,
            letterSpacing: 8,
            textTransform: "uppercase",
            color: ACCENT,
            opacity: interpolate(frame, [25, 50], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          PrismaticWorks
        </div>
      </div>
    </Scene>
  );
};

// ---------- Scene 2: Positioning ----------
const Positioning: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const y = interpolate(spring({ frame, fps, config: { damping: 200 } }), [0, 1], [40, 0]);
  return (
    <Scene duration={120}>
      <div style={{ textAlign: "center", maxWidth: 1400, transform: `translateY(${y}px)` }}>
        <div style={{ fontFamily: FONT, fontSize: 34, letterSpacing: 4, color: "#9aa3c7", marginBottom: 20 }}>
          AI &amp; AUTOMATION AGENCY
        </div>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 76, lineHeight: 1.15, color: "#fff" }}>
          We build the <span style={{ color: ACCENT }}>AI systems</span>
          <br />
          that run your business.
        </div>
      </div>
    </Scene>
  );
};

// ---------- Scene 3: Services ----------
const SERVICES = [
  "AI Agents & Assistants",
  "Workflow Automation",
  "Content Pipelines",
  "Custom Integrations",
];
const Services: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Scene duration={150}>
      <div style={{ width: 1200 }}>
        <div style={{ fontFamily: FONT, fontSize: 32, letterSpacing: 6, color: "#9aa3c7", marginBottom: 36, textTransform: "uppercase" }}>
          What we do
        </div>
        {SERVICES.map((label, i) => {
          const start = 12 + i * 18;
          const s = spring({ frame: frame - start, fps, config: { damping: 200 } });
          const x = interpolate(s, [0, 1], [-50, 0]);
          return (
            <div
              key={label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 24,
                marginBottom: 26,
                opacity: s,
                transform: `translateX(${x}px)`,
              }}
            >
              <div style={{ width: 14, height: 14, borderRadius: 4, background: SPECTRUM[i % SPECTRUM.length] }} />
              <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 58, color: "#fff" }}>{label}</div>
            </div>
          );
        })}
      </div>
    </Scene>
  );
};

// ---------- Scene 4: Value ----------
const Value: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 200 } });
  return (
    <Scene duration={90}>
      <div style={{ textAlign: "center", opacity: s }}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 80, color: "#fff", lineHeight: 1.2 }}>
          From idea to <span style={{ color: ACCENT }}>deployed system</span>
        </div>
        <div style={{ marginTop: 18, fontFamily: FONT, fontSize: 40, color: "#9aa3c7" }}>
          — faster than you think.
        </div>
      </div>
    </Scene>
  );
};

// ---------- Scene 5: CTA ----------
const CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 200 } });
  const scale = interpolate(s, [0, 1], [0.9, 1]);
  return (
    <Scene duration={90}>
      <div style={{ textAlign: "center", transform: `scale(${scale})` }}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 72, color: "#fff" }}>
          Let&apos;s build yours.
        </div>
        <div
          style={{
            marginTop: 30,
            display: "inline-block",
            padding: "18px 44px",
            borderRadius: 14,
            border: `2px solid ${ACCENT}`,
            fontFamily: FONT,
            fontWeight: 700,
            fontSize: 44,
            letterSpacing: 2,
            color: ACCENT,
          }}
        >
          prismaticworks.com
        </div>
      </div>
    </Scene>
  );
};

// ---------- Root marketing composition ----------
export const MarketingVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      <Audio src={staticFile("music.wav")} />
      <Background />
      <Series>
        <Series.Sequence durationInFrames={90}>
          <Hook />
        </Series.Sequence>
        <Series.Sequence durationInFrames={120}>
          <Positioning />
        </Series.Sequence>
        <Series.Sequence durationInFrames={150}>
          <Services />
        </Series.Sequence>
        <Series.Sequence durationInFrames={90}>
          <Value />
        </Series.Sequence>
        <Series.Sequence durationInFrames={90}>
          <CTA />
        </Series.Sequence>
      </Series>
      {/* Soft vignette */}
      <AbsoluteFill
        style={{
          boxShadow: "inset 0 0 300px rgba(0,0,0,0.7)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
