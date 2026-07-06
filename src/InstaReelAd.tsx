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

// =====================================================================
//  CONTACT INFO — edit these two lines, then re-render. Used in the CTA.
// =====================================================================
const WHATSAPP = "+91 79721 65049"; // PrismaticWorks WhatsApp number
const EMAIL = "__EMAIL_REDACTED__"; // PrismaticWorks agency email
// =====================================================================

// ---- Shared palette (matches MarketingVideo / PrismaticWorks brand) ----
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
const useSceneOpacity = (duration: number, fade = 10) => {
  const frame = useCurrentFrame();
  return interpolate(frame, [0, fade, duration - fade, duration], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
};

// ---------- Continuous animated background ----------
const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();
  const x1 = interpolate(frame, [0, 450], [35, 65]);
  const x2 = interpolate(frame, [0, 450], [70, 40]);
  const shimmer = interpolate(frame % 120, [0, 60, 120], [0.35, 0.75, 0.35]);

  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${x1}% 25%, rgba(90,123,255,0.20), transparent 55%)`,
        }}
      />
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at ${x2}% 78%, rgba(179,90,255,0.16), transparent 55%)`,
        }}
      />
      {/* Thin spectrum accent line */}
      <div
        style={{
          position: "absolute",
          bottom: 220,
          left: 0,
          width,
          height: 4,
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

// Reusable centered scene shell (vertical-safe padding).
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
        padding: 90,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

// ---------- Scene 1: Hook (3s) ----------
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
            fontSize: 96,
            color: "#fff",
            lineHeight: 1.1,
            textShadow: "0 0 40px rgba(90,123,255,0.5)",
          }}
        >
          Still don&apos;t have a{" "}
          <span style={{ color: ACCENT }}>website?</span>
        </div>
        <div
          style={{
            marginTop: 28,
            fontFamily: FONT,
            fontSize: 40,
            color: "#9aa3c7",
            lineHeight: 1.3,
            opacity: interpolate(frame, [25, 50], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Your competitors do.
        </div>
      </div>
    </Scene>
  );
};

// ---------- Scene 2: Positioning (3.5s) ----------
const Positioning: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const y = interpolate(
    spring({ frame, fps, config: { damping: 200 } }),
    [0, 1],
    [40, 0]
  );
  return (
    <Scene duration={105}>
      <div style={{ textAlign: "center", transform: `translateY(${y}px)` }}>
        <div
          style={{
            fontFamily: FONT,
            fontSize: 34,
            letterSpacing: 4,
            color: ACCENT,
            marginBottom: 24,
            textTransform: "uppercase",
          }}
        >
          PrismaticWorks
        </div>
        <div
          style={{
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 88,
            lineHeight: 1.15,
            color: "#fff",
          }}
        >
          We build your{" "}
          <span style={{ color: ACCENT }}>website, app &amp; software</span>.
        </div>
        <div
          style={{
            marginTop: 40,
            display: "inline-block",
            padding: "16px 40px",
            borderRadius: 999,
            background: ACCENT,
            color: BG,
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 44,
            letterSpacing: 1,
          }}
        >
          Starting at ₹5,000
        </div>
      </div>
    </Scene>
  );
};

// ---------- Scene 3: Services (4s) ----------
const SERVICES = [
  "Business Websites",
  "Mobile Apps",
  "Custom Software",
  "SaaS Platforms",
];
const Services: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Scene duration={120}>
      <div style={{ width: "100%" }}>
        <div
          style={{
            fontFamily: FONT,
            fontSize: 32,
            letterSpacing: 6,
            color: "#9aa3c7",
            marginBottom: 44,
            textTransform: "uppercase",
          }}
        >
          What we build
        </div>
        {SERVICES.map((label, i) => {
          const start = 10 + i * 16;
          const s = spring({ frame: frame - start, fps, config: { damping: 200 } });
          const x = interpolate(s, [0, 1], [-60, 0]);
          return (
            <div
              key={label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 28,
                marginBottom: 38,
                opacity: s,
                transform: `translateX(${x}px)`,
              }}
            >
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 5,
                  background: SPECTRUM[i % SPECTRUM.length],
                }}
              />
              <div
                style={{
                  fontFamily: FONT,
                  fontWeight: 700,
                  fontSize: 66,
                  color: "#fff",
                }}
              >
                {label}
              </div>
            </div>
          );
        })}
      </div>
    </Scene>
  );
};

// ---------- Scene 4: CTA (4.5s) ----------
const CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 200 } });
  const scale = interpolate(s, [0, 1], [0.9, 1]);
  const pulse = 1 + 0.03 * Math.sin((frame / 12) * Math.PI);
  return (
    <Scene duration={135}>
      <div style={{ textAlign: "center", transform: `scale(${scale})` }}>
        <div
          style={{
            fontFamily: FONT,
            fontWeight: 800,
            fontSize: 82,
            color: "#fff",
            lineHeight: 1.15,
          }}
        >
          Let&apos;s build yours.
        </div>
        <div
          style={{
            marginTop: 40,
            display: "inline-block",
            padding: "26px 56px",
            borderRadius: 18,
            border: `3px solid ${ACCENT}`,
            fontFamily: FONT,
            fontWeight: 700,
            fontSize: 48,
            letterSpacing: 1,
            color: ACCENT,
            transform: `scale(${pulse})`,
            boxShadow: `0 0 40px rgba(255,157,46,0.35)`,
          }}
        >
          Message us on WhatsApp
        </div>
        <div
          style={{
            marginTop: 44,
            fontFamily: FONT,
            fontSize: 38,
            fontWeight: 700,
            color: "#fff",
          }}
        >
          {WHATSAPP}
        </div>
        <div
          style={{
            marginTop: 12,
            fontFamily: FONT,
            fontSize: 32,
            color: "#9aa3c7",
          }}
        >
          {EMAIL}
        </div>
      </div>
    </Scene>
  );
};

// ---------- Root Instagram Reel composition (9:16, 15s) ----------
export const InstaReelAd: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      <Audio src={staticFile("music.wav")} />
      <Background />
      <Series>
        <Series.Sequence durationInFrames={90}>
          <Hook />
        </Series.Sequence>
        <Series.Sequence durationInFrames={105}>
          <Positioning />
        </Series.Sequence>
        <Series.Sequence durationInFrames={120}>
          <Services />
        </Series.Sequence>
        <Series.Sequence durationInFrames={135}>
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
