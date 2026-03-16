import { Composition } from "remotion";
import { FinanceReel } from "./FinanceReel";

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="FinanceReel"
        component={FinanceReel}
        durationInFrames={300}  // 10 seconds at 30fps
        fps={30}
        width={720}
        height={1280}
        defaultProps={{

          // ── HOOK TEXT ─────────────────────────────────────────────
          hookText: "POV: you finally learn what school never taught you",

          // ══════════════════════════════════════════════════════════
          // VIDEO SOURCE — priority order:
          //   1. localVideo  → always wins, most reliable for rendering
          //   2. pexelsVideoId + pexelsApiKey → fetched live via API
          //   3. fallback gradient → used if neither is set
          // ══════════════════════════════════════════════════════════

          // ── OPTION A: LOCAL VIDEO (Mixkit / any platform) ─────────
          // 1. Go to https://mixkit.co/free-stock-video/
          //    Search: "stock market dark" / "money cinematic" / "city night"
          // 2. Download MP4 → drop into /public/videos/
          // 3. Set filename below (just the filename, not full path)
          // 4. Leave pexelsVideoId blank or it will be ignored anyway
          localVideo: "bg1.mp4",           // e.g. "dark-finance.mp4"

          // ── OPTION B: PEXELS API ──────────────────────────────────
          // 1. Get free key at https://www.pexels.com/api/
          // 2. Find video at https://www.pexels.com/search/videos/finance/
          // 3. Copy ID from URL: pexels.com/video/title-XXXXXXX/
          // (ignored if localVideo is set)
          pexelsVideoId: "",
          pexelsApiKey:  "",

          // ── VIDEO BALANCE CONTROLS ────────────────────────────────
          //                        word cloud  typewriter  stat slam
          videoBrightness:  0.45,  // 0.45       0.40        0.20
          videoSaturation:  0.70,  // 0.70       0.60        0.50
          videoPlaybackRate:0.50,  // 0.50       0.40        0.30
          videoBlur:        0,     // 0          1           0
          overlayOpacity:   0.35,  // 0.35       0.35        0.45

          // ── AUDIO ─────────────────────────────────────────────────
          // Drop MP3/WAV into /public/audio/ then set filename below
          // Best free source: https://pixabay.com/music/
          // Search: "dark ambient cinematic" — BPM 70–90
          audioTrack:         "audio1.mp3",   // e.g. "dark-ambient.mp3"
          audioVolume:        0.6,
          audioFadeInFrames:  30,   // 1s
          audioFadeOutFrames: 45,   // 1.5s

          // ── WORD CLOUD ────────────────────────────────────────────
          // size: "lg" = bold headline | "md" = medium | "sm" = fine print
          wordCloudItems: [
            // lg — most emotionally charged / well-known
            { label: "Great Depression",            size: "lg" },
            { label: "Enron Scandal",               size: "lg" },
            { label: "Bernie Madoff Ponzi Scheme",  size: "lg" },
            { label: "European Debt Crisis",        size: "lg" },
            { label: "Nixon Shock",                 size: "lg" },
            { label: "Terra-Luna Crypto Crash",     size: "lg" },
            { label: "Compound Interest",           size: "lg" },
            { label: "Index Funds",                 size: "lg" },
            { label: "Passive Income",              size: "lg" },
            // md — core concepts
            { label: "Tulip Financial Bubble",      size: "md" },
            { label: "Dot Com Bubble",              size: "md" },
            { label: "Black Monday",                size: "md" },
            { label: "Lehman Brothers Collapse",    size: "md" },
            { label: "FTX Collapse",                size: "md" },
            { label: "GameStop Short Squeeze",      size: "md" },
            { label: "South Sea Bubble",            size: "md" },
            { label: "Evergrande Crisis",           size: "md" },
            { label: "Asian Currency Crisis",       size: "md" },
            { label: "'29 Wall Street Crash",       size: "md" },
            { label: "Emergency Fund",              size: "md" },
            { label: "Dollar-Cost Averaging",       size: "md" },
            { label: "Net Worth",                   size: "md" },
            { label: "FIRE Movement",               size: "md" },
            { label: "Diversification",             size: "md" },
            { label: "Asset Allocation",            size: "md" },
            { label: "Credit Score",                size: "md" },
            // sm — obscure but interesting
            { label: "Silicon Valley Bank Collapse",size: "sm" },
            { label: "Great Bond Massacre",         size: "sm" },
            { label: "Mississippi Bubble",          size: "sm" },
            { label: "Tax-Loss Harvesting",         size: "sm" },
            { label: "4% Withdrawal Rule",          size: "sm" },
            { label: "Roth IRA vs 401(k)",          size: "sm" },
            { label: "Inflation Hedge",             size: "sm" },
            { label: "Debt Avalanche",              size: "sm" },
            { label: "Bull vs Bear Market",         size: "sm" },
            { label: "Japanese Asset Price Bubble", size: "sm" },
          ],
        }}
      />
    </>
  );
};
