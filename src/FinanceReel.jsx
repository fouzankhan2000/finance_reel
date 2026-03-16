import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Sequence,
  Audio,
  staticFile,
} from "remotion";
import { useState, useEffect, useMemo } from "react";

// ─── Video Source Resolution ──────────────────────────────────────────────────
// Priority: localVideo → Pexels API → fallback gradient
//
// localVideo    = filename in /public/videos/ (Mixkit, Artgrid, any platform)
// pexelsVideoId = video ID from pexels.com URL
// pexelsApiKey  = free key from pexels.com/api
//
// If localVideo is set, Pexels is ignored entirely.
// If neither is set, a cinematic gradient is used as fallback.

function useVideoSource(localVideo, pexelsVideoId, pexelsApiKey) {
  const [pexelsUrl, setPexelsUrl] = useState(null);

  useEffect(() => {
    // Skip Pexels fetch if local video is provided
    if (localVideo || !pexelsApiKey || !pexelsVideoId) return;
    fetch(`https://api.pexels.com/videos/videos/${pexelsVideoId}`, {
      headers: { Authorization: pexelsApiKey },
    })
      .then((r) => r.json())
      .then((data) => {
        const files = data?.video_files || [];
        const best =
          files.find((f) => f.quality === "hd") ||
          files.find((f) => f.quality === "sd");
        if (best) setPexelsUrl(best.link);
      })
      .catch(() => {});
  }, [localVideo, pexelsVideoId, pexelsApiKey]);

  // Return resolved source info
  if (localVideo) {
    return { url: staticFile(`videos/${localVideo}`), source: "local" };
  }
  if (pexelsUrl) {
    return { url: pexelsUrl, source: "pexels" };
  }
  return { url: null, source: "fallback" };
}

// ─── Audio with Fade In / Out ─────────────────────────────────────────────────

const AudioTrack = ({ audioTrack, audioVolume, audioFadeInFrames, audioFadeOutFrames }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  if (!audioTrack) return null;

  const fadeIn  = interpolate(frame, [0, audioFadeInFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - audioFadeOutFrames, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <Audio
      src={staticFile(`audio/${audioTrack}`)}
      volume={audioVolume * Math.min(fadeIn, fadeOut)}
      loop
    />
  );
};

// ─── Stock Video Element ──────────────────────────────────────────────────────

const StockVideo = ({ url, isLocal, brightness, saturation, playbackRate, blur }) => {
  const filter = [
    `brightness(${brightness})`,
    `saturate(${saturation})`,
    blur > 0 ? `blur(${blur}px)` : "",
  ].filter(Boolean).join(" ");

  return (
    <video
      src={url}
      style={{
        position: "absolute",
        width: "100%", height: "100%",
        objectFit: "cover",
        filter,
      }}
      autoPlay
      muted
      loop
      playsInline
      ref={(el) => { if (el) el.playbackRate = playbackRate; }}
    />
  );
};

// ─── Fallback Gradient Background ────────────────────────────────────────────

const FallbackBg = ({ phase }) => (
  <div style={{
    position: "absolute", inset: 0,
    background: phase === "hook"
      ? "radial-gradient(ellipse at 45% 35%, #7a1515 0%, #2e0404 45%, #080000 100%)"
      : "radial-gradient(ellipse at 50% 40%, #5c0000 0%, #1a0000 45%, #030000 100%)",
  }} />
);

// ─── Film Grain ───────────────────────────────────────────────────────────────

const FilmGrain = ({ frame, opacity = 0.06 }) => {
  const seed = (frame * 11 + 7) % 200;
  return (
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity, pointerEvents: "none", mixBlendMode: "overlay" }}>
      <filter id={`g${seed}`}>
        <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="4" seed={seed} stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter={`url(#g${seed})`} />
    </svg>
  );
};

// ─── Deterministic Word Scatter ───────────────────────────────────────────────

function getWordPosition(index, total) {
  const goldenAngle = 137.508;
  const angle  = (index * goldenAngle * Math.PI) / 180;
  const radius = 8 + (index / total) * 42;
  const cx     = 50 + radius * Math.cos(angle);
  const cy     = 52 + radius * Math.sin(angle);
  return {
    cx:       Math.max(5,  Math.min(95, cx)),
    cy:       Math.max(4,  Math.min(96, cy)),
    rotation: ((index * 53) % 26) - 13,
  };
}

// ─── Individual Word ──────────────────────────────────────────────────────────

const Word = ({ item, index, total, frame, fps }) => {
  const { cx, cy, rotation } = useMemo(() => getWordPosition(index, total), [index, total]);
  const localFrame = frame - index * 2;

  const scale   = spring({ frame: localFrame, fps, config: { damping: 16, stiffness: 200, mass: 0.5 }, from: 0, to: 1 });
  const opacity = interpolate(localFrame, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const sizeMap   = { lg: 30, md: 21, sm: 14 };
  const weightMap = { lg: 800, md: 600, sm: 400 };

  return (
    <div style={{
      position: "absolute",
      left: `${cx}%`, top: `${cy}%`,
      transform: `translate(-50%, -50%) rotate(${rotation}deg) scale(${scale})`,
      opacity,
      fontSize:   sizeMap[item.size]   ?? 18,
      fontWeight: weightMap[item.size] ?? 500,
      color: item.size === "lg" ? "#fff" : "rgba(255,255,255,0.88)",
      fontFamily: "'Georgia', 'Times New Roman', serif",
      textShadow: item.size === "lg"
        ? "0 0 24px rgba(220,40,40,0.6), 0 2px 14px rgba(0,0,0,0.95)"
        : "0 2px 10px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.8)",
      whiteSpace: "nowrap",
      letterSpacing: item.size === "lg" ? "0.03em" : "0em",
      pointerEvents: "none", userSelect: "none",
    }}>
      {item.label}
    </div>
  );
};

// ─── Background Layer — handles all 3 sources ────────────────────────────────

const BackgroundLayer = ({ videoSource, phase, brightness, saturation, playbackRate, blur }) => {
  if (videoSource.source === "fallback") {
    return <FallbackBg phase={phase} />;
  }
  return (
    <StockVideo
      url={videoSource.url}
      isLocal={videoSource.source === "local"}
      brightness={brightness}
      saturation={saturation}
      playbackRate={playbackRate}
      blur={blur}
    />
  );
};

// ─── Phase 1: Hook ────────────────────────────────────────────────────────────

const HookPhase = ({ hookText, frame, fps, videoSource, videoBrightness, videoSaturation, videoPlaybackRate, videoBlur, overlayOpacity }) => {
  const textOpacity = interpolate(frame, [4, 22],  [0, 1],  { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const textY       = interpolate(frame, [4, 22],  [28, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const bgScale     = interpolate(frame, [0, 90],  [1, 1.06], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill>
      {/* Background */}
      <div style={{ position: "absolute", inset: 0, transform: `scale(${bgScale})`, transformOrigin: "center" }}>
        <BackgroundLayer videoSource={videoSource} phase="hook" brightness={videoBrightness} saturation={videoSaturation} playbackRate={videoPlaybackRate} blur={videoBlur} />
      </div>

      {/* Red atmospheric glow */}
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 48% 32%, rgba(190,45,45,${overlayOpacity + 0.2}) 0%, rgba(100,10,10,${overlayOpacity * 0.7}) 52%, transparent 72%)`, mixBlendMode: "screen" }} />
      {/* Vignette */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 38%, transparent 28%, rgba(0,0,0,0.82) 100%)" }} />
      {/* Bottom gradient */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "55%", background: "linear-gradient(to top, rgba(0,0,0,0.88) 0%, transparent 100%)" }} />

      <FilmGrain frame={frame} opacity={0.07} />

      {/* Hook text */}
      <div style={{ position: "absolute", bottom: "14%", left: 0, right: 0, textAlign: "center", padding: "0 40px", opacity: textOpacity, transform: `translateY(${textY}px)` }}>
        <p style={{ margin: "0 0 10px 0", fontSize: 16, fontWeight: 500, color: "rgba(255,180,180,0.85)", fontFamily: "'Georgia', serif", letterSpacing: "0.18em", textTransform: "uppercase", textShadow: "0 2px 12px rgba(0,0,0,0.9)" }}>
          Personal Finance
        </p>
        <p style={{ margin: 0, fontSize: 40, fontWeight: 800, color: "#ffffff", fontFamily: "'Georgia', serif", lineHeight: 1.22, textShadow: "0 3px 24px rgba(0,0,0,0.95), 0 0 60px rgba(0,0,0,0.6)", letterSpacing: "0.01em" }}>
          {hookText}
        </p>
        <div style={{ margin: "16px auto 0", width: 48, height: 3, background: "linear-gradient(to right, transparent, #cc2222, transparent)", borderRadius: 2, opacity: 0.9 }} />
      </div>
    </AbsoluteFill>
  );
};

// ─── Phase 2: Word Cloud ──────────────────────────────────────────────────────

const WordCloudPhase = ({ wordCloudItems, frame, fps, videoSource, videoBrightness, videoSaturation, videoPlaybackRate, videoBlur, overlayOpacity }) => {
  const redProgress     = interpolate(frame, [0, 40], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cloudBrightness = Math.max(0.1, videoBrightness - 0.15);

  return (
    <AbsoluteFill>
      <BackgroundLayer videoSource={videoSource} phase="cloud" brightness={cloudBrightness} saturation={videoSaturation * 0.7} playbackRate={videoPlaybackRate} blur={videoBlur} />

      {/* Red overlay */}
      <div style={{ position: "absolute", inset: 0, background: `rgba(110,0,0,${overlayOpacity + redProgress * 0.25})` }} />
      {/* Central glow */}
      <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 50% 46%, rgba(210,25,25,${overlayOpacity + 0.1}) 0%, transparent 62%)` }} />

      <FilmGrain frame={frame} opacity={0.08} />

      {wordCloudItems.map((item, i) => (
        <Word key={item.label} item={item} index={i} total={wordCloudItems.length} frame={frame} fps={fps} />
      ))}
    </AbsoluteFill>
  );
};

// ─── Flash Transition ─────────────────────────────────────────────────────────

const FlashTransition = ({ frame }) => {
  const opacity = interpolate(frame, [0, 4, 14], [0, 0.75, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, #ff2020, #8B0000)", opacity, pointerEvents: "none", zIndex: 99 }} />;
};

// ─── Root Component ───────────────────────────────────────────────────────────

export const FinanceReel = ({
  hookText,
  // video sources
  localVideo,
  pexelsVideoId,
  pexelsApiKey,
  // video balance
  videoBrightness,
  videoSaturation,
  videoPlaybackRate,
  videoBlur,
  overlayOpacity,
  // word cloud
  wordCloudItems,
  // audio
  audioTrack,
  audioVolume,
  audioFadeInFrames,
  audioFadeOutFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // Resolve video source — local takes priority over Pexels
  const videoSource = useVideoSource(localVideo, pexelsVideoId, pexelsApiKey);

  // Prop defaults
  const brightness   = videoBrightness    ?? 0.45;
  const saturation   = videoSaturation    ?? 0.7;
  const playbackRate = videoPlaybackRate  ?? 0.5;
  const blur         = videoBlur          ?? 0;
  const overlay      = overlayOpacity     ?? 0.35;

  const videoProps = { videoSource, videoBrightness: brightness, videoSaturation: saturation, videoPlaybackRate: playbackRate, videoBlur: blur, overlayOpacity: overlay };

  const HOOK_END = 90; // 3 seconds

  return (
    <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>

      {/* 🎵 Audio */}
      <AudioTrack
        audioTrack={audioTrack}
        audioVolume={audioVolume ?? 0.6}
        audioFadeInFrames={audioFadeInFrames ?? 30}
        audioFadeOutFrames={audioFadeOutFrames ?? 45}
      />

      {/* Phase 1 — Hook */}
      <Sequence from={0} durationInFrames={HOOK_END + 6}>
        <HookPhase hookText={hookText} frame={frame} fps={fps} {...videoProps} />
      </Sequence>

      {/* Flash */}
      <Sequence from={HOOK_END - 2} durationInFrames={16}>
        <FlashTransition frame={frame - (HOOK_END - 2)} />
      </Sequence>

      {/* Phase 2 — Word Cloud */}
      <Sequence from={HOOK_END} durationInFrames={durationInFrames - HOOK_END}>
        <WordCloudPhase wordCloudItems={wordCloudItems} frame={frame - HOOK_END} fps={fps} {...videoProps} />
      </Sequence>

    </AbsoluteFill>
  );
};
