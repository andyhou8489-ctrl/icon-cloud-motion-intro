# QA Checklist

Before handing back a preview:

- `npm run lint` has 0 errors.
- `npm run inspect -- --at <times> --json` has 0 layout issues.
- Keyframe screenshots exist for:
  - first reveal
  - gather moment
  - scatter moment
  - orbit hero hold
  - exit/handoff
- The icon cloud does not cover the face.
- The icon cloud does not cover subtitles.
- The gather/scatter timing matches narration cues.
- User-provided logos are visible and not distorted.
- Fallback icons are clearly generic and not fake brand marks.
- The intro exits cleanly before the next topic.
- Final render has not been run unless the user approved `Render Final`.
