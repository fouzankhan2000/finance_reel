# 🎬 Finance Reel — Remotion Project

> Viral POV word-cloud style reels for Personal Finance & Investing content.
> Built with Remotion. Fully configurable from a single file: `src/Root.jsx`

---

## 🚀 Quick Start

```bash
# 1. Install dependencies (run once)
npm install

# 2. Preview live in browser
npx remotion studio src/index.jsx

# 3. Render to MP4
npx remotion render FinanceReel out/reel.mp4 --codec=h264
```

---

## 📁 Project Structure

```
finance-reel/
├── src/
│   ├── index.jsx          # Remotion entry point — do not edit
│   ├── Root.jsx           # ← EDIT THIS for every reel
│   └── FinanceReel.jsx    # Animation engine — edit only for advanced changes
│
├── public/
│   ├── videos/
│   │   ├── README.md      # Mixkit/video search tips
│   │   └── *.mp4          # Drop downloaded videos here
│   └── audio/
│       ├── README.md      # Music source tips
│       └── *.mp3          # Drop music files here
│
├── out/                   # Rendered MP4s land here (auto-created)
├── package.json
└── README.md
```

---

## 🎨 Customizing a Reel (src/Root.jsx)

Everything is controlled from `src/Root.jsx`. Change one reel at a time.

### Hook Text
```jsx
hookText: "POV: you finally learn what school never taught you",
```

---

### Video Source (pick ONE option)

**Option A — Local video (Mixkit or any platform, most reliable)**
```jsx
localVideo:    "dark-finance.mp4",  // filename in /public/videos/
pexelsVideoId: "",
pexelsApiKey:  "",
```

**Option B — Pexels API (convenient, no download needed)**
```jsx
localVideo:    "",
pexelsVideoId: "6693661",           // ID from pexels.com video URL
pexelsApiKey:  "your-key-here",     // free at pexels.com/api
```

---

### Video Balance Controls

```jsx
videoBrightness:   0.45,  // 0.2 (dark) → 0.7 (bright)
videoSaturation:   0.70,  // 0.0 (B&W)  → 1.0 (full color)
videoPlaybackRate: 0.50,  // 0.3 (slow) → 1.0 (normal)
videoBlur:         0,     // 0 (sharp)  → 4 (blurred)
overlayOpacity:    0.35,  // 0.2 (subtle) → 0.6 (heavy)
```

**Recommended values per reel style:**

| Style      | Brightness | Saturation | Speed | Blur |
|------------|-----------|------------|-------|------|
| Word Cloud | `0.45`    | `0.70`     | `0.5` | `0`  |
| Typewriter | `0.40`    | `0.60`     | `0.4` | `1`  |
| Stat Slam  | `0.20`    | `0.50`     | `0.3` | `0`  |
| Scroll     | `0.40`    | `0.60`     | `0.5` | `1`  |

---

### Audio

```jsx
audioTrack:         "dark-ambient.mp3", // filename in /public/audio/
audioVolume:        0.6,                // 0.0–1.0
audioFadeInFrames:  30,                 // 1 second
audioFadeOutFrames: 45,                 // 1.5 seconds
```

Best free music: [pixabay.com/music](https://pixabay.com/music) → search `"dark ambient cinematic"`

---

### Word Cloud

```jsx
wordCloudItems: [
  { label: "Great Depression",   size: "lg" },  // lg = bold, most important
  { label: "Compound Interest",  size: "md" },  // md = medium
  { label: "Tax-Loss Harvesting",size: "sm" },  // sm = fine print
],
```

**Word cloud strategy:**
- `lg` → Famous scandals/events (most emotionally charged)
- `md` → Core concepts everyone should know
- `sm` → Obscure but interesting terms

---

## 🎬 Reel Timeline

```
0–3s   Hook phase    — POV text fades in over moody background
3s     Flash cut     — Red flash transition
3–10s  Word cloud    — Terms spring in with staggered animation
```

---

## 📐 Output Specs

| | |
|---|---|
| Resolution | 720 × 1280 (9:16 vertical) |
| Duration   | 10 seconds (300 frames) |
| FPS        | 30 |
| Format     | H.264 MP4 |

To change duration: update `durationInFrames` in `Root.jsx` (frames = seconds × 30)

---

## 🎥 Best Video Search Terms

**Finance track (red theme):**
- Pexels / Mixkit: `"stock market dark"` `"money cinematic"` `"city night finance"` `"rain window night"`

**Subscription track (teal theme):**
- Pexels / Mixkit: `"phone screen dark"` `"laptop night glow"` `"credit card close up"`

**Video checklist before using:**
- ✅ Slow moving or static
- ✅ Naturally dark — no bright zones
- ✅ No text, logos, or watermarks
- ✅ Dark brown/amber or dark blue tones
- ❌ No fast cuts or action
- ❌ No bright whites or neon colors

---

## ⚡ Render Commands

```bash
# Standard render
npx remotion render FinanceReel out/reel.mp4 --codec=h264

# High quality
npx remotion render FinanceReel out/reel.mp4 --codec=h264 --crf=18

# Fast preview render
npx remotion render FinanceReel out/reel.mp4 --codec=h264 --crf=28

# Faster render (use more CPU cores)
npx remotion render FinanceReel out/reel.mp4 --codec=h264 --concurrency=4
```

---

## 🛠️ Troubleshooting

| Problem | Fix |
|---|---|
| `command not found: remotion` | Run `npm install` first |
| Video is black in preview | Check Pexels API key + video ID |
| Music not playing | Check filename matches exactly incl. `.mp3` |
| Words overlapping | Remove some `sm` items or reduce font sizes in FinanceReel.jsx |
| Render takes too long | Add `--concurrency=4` to render command |
| Hook text cut off | Shorten `hookText` or reduce `fontSize` in FinanceReel.jsx |

