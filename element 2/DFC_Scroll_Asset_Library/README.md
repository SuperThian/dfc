# DFC — Illustrated Scrollytelling Asset Library

## Status
93 individual original vector assets, each provided as SVG and PNG. The vector style uses bold navy outlines, flat saturated colors and selective halftone accents derived from the approved church art. It is intentionally simpler than the more detailed comic illustration; not a pixel-identical style match. All architecture is illustrative, not an accurate reconstruction. Generic people are not depictions of named historical figures. The approved church image and generated concept sheet in 11_reference are references only, not cleaned production artwork.

## Parallax
Four palettes (roots, ideas, community, legacy), each with four independent layers using the same 1920 × 540 viewBox and 3840 × 1080 PNG canvas. Stack at the same bottom-left origin. Repeat horizontally without scaling the layers independently. Suggested speeds: sky 0, far hills 0.2, middle hills 0.4, foreground 0.8. Buildings, people and celestial objects are independent overlays. The four palettes currently share landscape geometry; architecture and scene objects provide narrative differences. The left/right raster boundary mean absolute channel difference was under 0.08 out of 255 for all 16 exported strips; tiny antialiasing differences remain.

## Animation notes
- sun_disc and sun_rays share a centered pivot; scale to common physical center.
- train_body_no_wheels: nominal wheel centers (88,177), (190,177), (297,177), (360,177) in the 410 × 195 body viewBox; position wheel SVGs independently, then animate their rotation. Smoke can float from chimney near (90,25). These are suggested placement anchors, not a rig.
- loading_ring: rotate around center. Cloud, moon, star, leaf and bird are separate.
- Walking poses are single static poses, not a frame-by-frame walk cycle or articulated rig.
- UI icons are artwork; build real buttons with accessible labels, not static image controls.
- Photo frame has a transparent opening; tape, corners and stamps can be overlaid separately. The original five archive photographs are not altered.

## Remaining work
Named portraits of W. E. B. Du Bois, Shirley Graham Du Bois and Elizabeth Freeman need verified archive reference images and higher-detail artwork. The concept sheet is not suitable for directly cutting out faces or for historical evidence. Additional higher-detail group scenes and bespoke chapter panoramas can be made using this pack as a base. No claim of historical fidelity for generic objects, clothing, or buildings. The website itself has not been modified. PNGs generated directly from SVG, no background removal or chroma-key extraction; original reference art is excluded from clean-alpha claims.

## File structure
See manifest.json for names, dimensions and SVG/PNG paths. PNGs are 2× the SVG nominal viewBox (UI small icons 5×). All asset sizes are native vector render sizes rather than upscaled crops.
