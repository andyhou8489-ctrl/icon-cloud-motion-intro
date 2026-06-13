---
name: icon-cloud-motion-intro
description: Build Apple/visionOS-style glass icon-cloud intros for talking-head videos. Use when the user wants the opening 8-15 seconds of a spoken video, demo, tutorial, product video, or social video to show logos/icons/materials gathering into a point, scattering into a rotating 3D icon cloud, and fading or handing off into the next scene. Also use when the user asks for 图标云, 聚拢散开, 粒子动效, 玻璃图标, 开场动效, or icon/logo particle intro based on a口播视频. Supports user-provided assets or asset names that Codex should source or replace with generated/fallback icons.
---

# Icon Cloud Motion Intro

Create a premium, semantic opening module for a talking-head video: icons gather, compress, scatter into a glassy rotating cloud, then exit cleanly. Keep this skill scoped to the intro module; do not take over the full video unless the user explicitly asks.

## Required Inputs

- A talking-head/source video.
- Optional transcript/SRT. If absent, transcribe or infer only the intro timing from the audio/video.
- Optional asset files: logos, screenshots, product images, UI icons.
- Optional asset names: product names, platforms, app names, topics, or file names to search for.

If the user gives only a video, create a useful default icon set from the video's topic. If asset names are missing and the content is unclear, ask for 6-20 asset names before building.

## Workflow

1. Inspect the source video with `scripts/inspect_video.sh`.
2. Identify the intro duration, usually 8-15 seconds. Prefer narration cues such as "these icons", "收起", "散开", "放到 PPT", "演示", "Codex 做的".
3. Choose gather/scatter timing. Use the defaults in `references/timing.md` unless the narration gives stronger cue points.
4. Resolve assets. Read `references/asset-policy.md` before searching or fabricating icons.
5. Copy `assets/template-project/` into a new project directory. Put the source video in `assets/source.mp4`; put icon images in `assets/icons/` when available.
6. Update `config.json` in the project. Keep all timing, icon names, icon file paths, and layout anchors configurable.
7. Build or edit the HyperFrames composition. If using HyperFrames, also use the `hyperframes` and `hyperframes-cli` skills.
8. Run validation:
   - `npm run lint`
   - `npm run inspect -- --at <key times> --json`
   - `node scripts/capture_keyframes.mjs <project-dir> <times>`
9. Return the preview URL and keyframe screenshots. Do not render the final video unless the user explicitly says `Render Final`.

## Design Rules

- Keep the subject's face unobstructed. Use `avoidFaceRegion` in `config.json`, and visually verify keyframes.
- Use glassy, layered icon cards: translucent white, soft blue glow, crisp icon centers.
- Make the motion semantic: gather on "收起", scatter on "散开", slow rotation during explanation, clean fade before the next topic.
- Use 12-24 icons by default. Fewer than 8 feels sparse; more than 30 can look noisy.
- Prefer a half-sphere/cloud on the non-face side of the frame for talking-head videos.
- Do not use cyberpunk code rain, rainbow progress bars, cheap confetti, noisy particles, or unrelated internal production text.
- Never cover subtitles with the icon cloud. If the source has burned-in subtitles, keep the cloud above the subtitle zone.

## Reference Routing

- Read `references/timing.md` when mapping narration to gather/scatter/exit times.
- Read `references/asset-policy.md` when the user provides asset names but not files.
- Read `references/motion-spec.md` before editing the icon-cloud animation or changing visual style.
- Read `references/qa-checklist.md` before handing back a preview.

## Template

Use `assets/template-project/` as the starting point for new intro projects. It contains:

- `index.html`: configurable HyperFrames composition with procedural fallback icons and optional image icons.
- `config.json`: timing, layout, caption, and icon-cloud settings.
- `DESIGN.md`: premium glass tech visual identity.
- `package.json` and `hyperframes.json`: preview/lint/inspect scripts.

## Final Render Gate

Preview generation is allowed. Final MP4 rendering is forbidden until the user explicitly approves with `Render Final` or an equivalent direct instruction.
