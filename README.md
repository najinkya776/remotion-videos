# remotion-videos

> General-purpose Remotion video studio. Claude writes the React compositions; you render MP4s locally free.
> TypeScript · Remotion · React

A code-driven video pipeline. No Premiere, no After Effects — just React components that produce MP4s. Built three reusable compositions:

| Composition | Duration | Format | Use case |
|---|---|---|---|
| `PrismaticIntro` | 5s | 16:9 | Animated logo intro |
| `MarketingVideo` | 18s | 16:9 | Brand reel with synth-music bed |
| `InstaReelAd` | 15s | 9:16 | Instagram Reel ad |

Each composition is plain React with TypeScript — easy to edit, branch, or generate new variants from a prompt.

## Quick start

```bash
git clone https://github.com/najinkya776/remotion-videos.git
cd remotion-videos
npm install

# Live editor (opens browser)
npm run dev

# Render a video
npm run render                # PrismaticIntro
npm run render:marketing      # MarketingVideo
npm run render:reel           # InstaReelAd

# Synthesize background music (uses node-sonic or similar)
npm run music
```

Output lands in `out/` as MP4.

## Why code-driven video

- **Reproducible** — same code → same video, byte-for-byte (with locked deps)
- **Free** — Remotion is MIT, rendering is local CPU/GPU, no SaaS bill
- **Versioned** — every video is a commit; A/B testing two intro variants is just two branches
- **AI-extensible** — Claude can author new compositions from a prompt

## Stack

- [Remotion 4](https://remotion.dev) — React-to-video framework
- React 19
- TypeScript 5

## Layout

```
remotion-videos/
├── src/
│   ├── Root.tsx                # composition registry
│   ├── PrismaticIntro.tsx      # 5s logo reveal
│   ├── MarketingVideo.tsx      # 18s brand reel
│   └── InstaReelAd.tsx         # 15s 9:16 IG Reel ad
├── public/                     # static assets
├── scripts/
│   └── genmusic.js             # background-music generator
├── out/                        # rendered MP4s (gitignored)
├── package.json
├── remotion.config.ts
└── tsconfig.json
```

## Tips

- Lock your `package-lock.json` — Remotion's bundler is sensitive to version drift
- Render with `--concurrency=4` for a CPU-bound speedup
- For 9:16 IG Reel, set composition width/height in `Root.tsx`

## License

MIT.

## Author

**najinkya776** — building tools that ship.
Email: __EMAIL_REDACTED__