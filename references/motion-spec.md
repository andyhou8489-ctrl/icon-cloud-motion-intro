# Motion Spec

The intro is a semantic 3D icon cloud, not generic particles.

## Visual Identity

- Canvas: darkened talking-head video.
- Cards: rounded glass squares, translucent white, subtle blue/green glow.
- Icon centers: high contrast, colorful, crisp.
- Depth: larger/brighter in front, smaller/dimmer behind.
- Rotation: slow, calm, product-film feel.

## Animation Phases

1. **Reveal**
   Icons appear near a hand/left-side anchor in staggered clusters.
2. **Gather**
   Icons compress into a tight orb or palm-center point.
3. **Pulse**
   The core brightens briefly to communicate control.
4. **Scatter**
   Icons expand into a sphere/half-sphere.
5. **Orbit**
   The cloud rotates slowly; icons drift with small sine-wave offsets.
6. **Exit**
   Cloud fades, contracts, or hands off into logo/workflow.

## Layout Defaults

- Composition: 1920x1080.
- Talking-head safe area: avoid the face and subtitle band.
- Default icon cloud center: `{ x: 520, y: 500 }` for right-side face framing.
- Default sphere radius: 245px.
- Subtitle safety zone: bottom 220px.
- Minimum distance from face center: 260px.

## Anti-Patterns

- Do not fill the whole frame with icons.
- Do not cover eyes, mouth, or expressive hand gestures.
- Do not use random noise, code rain, confetti, or glitter particles.
- Do not animate every icon identically.
- Do not keep the cloud static for more than 3 seconds.
- Do not make the icon cards look like flat stickers; they need depth.
