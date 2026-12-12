# Content Illustration Sources

These illustrations were supplied by the project owner as original assets for Microneedles Wiki. No external web images were downloaded or substituted.

## Introduction

| File | Subject | Dimensions | Generation tool | Generation date | Purpose |
| --- | --- | --- | --- | --- | --- |
| `assets/images/oral-delivery.png` | Oral medicine moving through the digestive system | 1448 × 1086 | Not supplied by project owner | Exact date not supplied; file timestamp is 2026-12-08 | Traditional delivery methods |
| `assets/images/transdermal-delivery.png` | Transdermal patch and medicine crossing the skin | 1448 × 1086 | Not supplied by project owner | Exact date not supplied; file timestamp is 2026-12-08 | Traditional delivery methods |
| `assets/images/injection.png` | Syringe delivering medicine beneath the skin | 1448 × 1086 | Not supplied by project owner | Exact date not supplied; file timestamp is 2026-12-08 | Traditional delivery methods |
| `assets/images/microneedle-hero.png` | Microneedle array overview | 1448 × 1086 | Not supplied by project owner | Exact date not supplied; file timestamp is 2026-12-08 | “What Are Microneedles?” visual |
| `assets/images/microneedle-detail.png` | Close-up microneedle structure | 1448 × 1086 | Not supplied by project owner | Exact date not supplied; file timestamp is 2026-12-08 | Interactive “Explore the Structure” visual |

## How They Work

| File | Subject | Dimensions | Alpha / format | Runtime use | Purpose |
| --- | --- | --- | --- | --- | --- |
| `assets/images/完整参考图.png` | Complete composition reference showing the microneedle array above a skin cross-section | 1448 × 1086 | 24bpp RGB, opaque | No | Composition reference only; not rendered as the interactive image |
| `assets/images/皮肤底图.png` | Independent skin cross-section illustration | 1536 × 1024 | 32bpp ARGB with transparent surrounding area | Yes | Skin layer beneath the draggable microneedle |
| `assets/images/微针素材.png` | Independent microneedle array illustration | 2172 × 724 | 32bpp ARGB with transparent background | Yes | Draggable microneedle layer |
| `assets/images/药物进入.png` | The project owner's replacement illustration showing therapeutic particles entering the skin | 1448 × 1086 | 32bpp ARGB with transparent surrounding area | Reference only | Delivery visual reference; its skin is not loaded into the page |
| `assets/images/组织液采样.png` | Microneedle patch on the skin with interstitial-fluid sampling arrows and sample molecules | 1536 × 1024 | 32bpp ARGB with transparent surrounding area | Reference only | Sampling visual reference; its skin and large arrows are not loaded |
| `assets/images/现场传感.png` | Microneedle patch on the skin with target molecules and an illustrative signal readout | 1448 × 1086 | 32bpp ARGB with transparent surrounding area | Reference only | Sensing visual reference; its full readout panel is not loaded |
| `assets/normalized/function-delivery-open-channels.png` | Earlier deterministic derivative of the owner-supplied Drug Delivery illustration | 1600 × 1200 | 32bpp RGBA on a transparent runtime canvas | No | Superseded because it contains a second skin scene |
| `assets/normalized/function-sampling.png` | Earlier normalized Sampling scene | 1600 × 1200 | 32bpp RGBA on a transparent runtime canvas | No | Superseded because it contains a second skin scene |
| `assets/normalized/function-sensing-signal.png` | Earlier deterministic composite using the owner-supplied Sensing scene | 1600 × 1200 | 32bpp RGBA on a transparent runtime canvas | No | Superseded because it contains a second skin scene |

### Record notes

- The supplied reference layers were provided together by the project owner on 2026-12-09.
- The exact generation tool and generation date were not supplied.
- The complete reference is retained for composition checking and is not loaded by the webpage.
- The shared skin structure is `assets/normalized/skin-base.png`, derived without pixel repainting from `皮肤底图.png`. It is the only skin illustration loaded into every How They Work state.
- `skin-base.png` remains the single bottom skin layer. The complete microneedle image is rendered above it with its original outline, opacity, color detail and internal structure; no duplicated skin, mask or clip-path is used to hide the needle.
- `assets/normalized/microarray.png` is the only inserted-microneedle image. It remains visible for the shared inserted state and for Sampling and Sensing; Delivery uses the same image for its withdrawal transition and then hides it while temporary microchannels remain.
- `药物进入.png`, `组织液采样.png`, and `现场传感.png` are visual references for the three branch overlays. Their full scenes and skin layers are not loaded into the page.
- The branch overlays are independent project-native inline SVG and CSS layers. Delivery depicts the solid-microneedle Poke-and-Patch sequence with temporary open microchannels, a formulation layer applied after withdrawal, and density-graded dermal diffusion; Sampling shows fluid gathering at each needle tip and moving upward inside the needle; Sensing uses a light molecule-to-signal readout. No generated bitmap or new skin image was introduced.
- The earlier full-scene runtime derivatives remain in the repository but are no longer referenced by the How They Work page.
- The Sensing readout and signal path are illustrative and are not experimental data.
- The drag animation and branch effects use one stage aspect ratio and fixed layer positions, preventing vertical jumps, horizontal shifts, or scale changes when branches change.
- The Chinese filenames were retained because they were supplied by the project owner; no file content was renamed or replaced.
- The assets are treated as project-original work supplied by the owner. The repository license for redistribution is still undetermined and requires confirmation before public release.

## Types of Microneedles

| File | Type | Dimensions | Alpha / format | Purpose |
| --- | --- | --- | --- | --- |
| `assets/images/实心微针.png` | Solid microneedle | 1254 × 1254 | 32bpp ARGB | Solid square display panel |
| `assets/images/涂层微针.png` | Coated microneedle | 1263 × 1246 | 32bpp ARGB | Coated square display panel; filename intentionally uses `涂层` |
| `assets/images/可溶微针.png` | Dissolving microneedle | 1263 × 1246 | 32bpp ARGB | Dissolving square display panel |
| `assets/images/中空微针.png` | Hollow microneedle | 1263 × 1246 | 32bpp ARGB | Hollow square display panel |

These four illustrations were supplied by the project owner and retain their original pixels, square/portrait canvas ratios and transparent backgrounds. They are not redrawn.

## Needle Design

| File | Subject | Dimensions | Runtime use | Derivation |
| --- | --- | --- | --- | --- |
| `assets/images/不同形状的腔体.png` | Owner-supplied reference sheet with four cavity examples | 2061 × 763 | Source only | Retained unchanged |
| `assets/images/不同材料的腔体.png` | Owner-supplied reference sheet with four internal-material examples | 1448 × 1086 | Source only | Retained unchanged |
| `assets/needle-design/cavity-circular.png` | Circular cavity option | 431 × 434 | Yes | Transparent crop of the corresponding source component; lower label excluded |
| `assets/needle-design/cavity-square.png` | Square cavity option | 430 × 434 | Yes | Transparent crop of the corresponding source component; lower label excluded |
| `assets/needle-design/cavity-triangular.png` | Triangular cavity option | 431 × 434 | Yes | Transparent crop of the corresponding source component; lower label excluded |
| `assets/needle-design/material-empty.png` | Empty cavity option | 339 × 339 | Yes | Transparent crop from the material reference sheet |
| `assets/needle-design/material-porous.png` | Porous material option | 339 × 339 | Yes | Transparent crop from the material reference sheet |
| `assets/needle-design/material-hydrogel.png` | Hydrogel option | 339 × 339 | Yes | Transparent crop from the material reference sheet |
| `assets/needle-design/material-functional.png` | Functional material option | 341 × 338 | Yes | Transparent crop from the material reference sheet |
| `assets/needle-design/hollow-microneedle-shell.png` | Single-needle outer shell | 1024 × 1024 | Yes | Deterministic alpha modification of `assets/normalized/hollow-microneedle.png`; only the yellow internal fill was made transparent |
| `assets/needle-design/material-empty-texture.png` | Empty material texture | 267 × 267 | Yes | Inner texture crop from the Empty Cavity option |
| `assets/needle-design/material-porous-texture.png` | Porous material texture | 266 × 267 | Yes | Inner texture crop from the Porous Material option |
| `assets/needle-design/material-hydrogel-texture.png` | Hydrogel texture | 267 × 266 | Yes | Inner texture crop from the Hydrogel option |
| `assets/needle-design/material-functional-texture.png` | Functional material texture | 268 × 266 | Yes | Inner texture crop from the Functional Material option |

- The central preview uses one fixed outer-needle image for every combination. Only clipped internal geometry and material texture layers change.
- The shell and textures are deterministic crops or transparency edits of owner-supplied assets. No AI-generated replacement image was created.
- The runtime asset directory contains only the three active cavity crops; the source sheets remain unchanged because they are owner-provided records.

## Backing Geometry

| File | Subject | Dimensions | Runtime use | Derivation |
| --- | --- | --- | --- | --- |
| `assets/images/不同形状的贴片.png` | Owner-supplied reference sheet with circular, square, and rectangular patch backings | 2061 × 763 | Source only | Retained unchanged |
| `assets/backing-geometry/backing-circular.png` | Circular backing with nine microneedles | 800 × 640 | Yes | Deterministic crop centered on a white canvas |
| `assets/backing-geometry/backing-square.png` | Square backing with nine microneedles | 800 × 640 | Yes | Deterministic crop centered on a white canvas |
| `assets/backing-geometry/backing-rectangular.png` | Rectangular backing with nine microneedles | 800 × 640 | Yes | Deterministic crop centered on a white canvas |

- The three runtime images keep the original pixels at 1:1 scale and use the same white background.
- Each crop retains the full backing boundary, all nine microneedles, and additional white space around the illustration.
- No microneedle was redrawn, resized, recolored, or structurally modified.
- The illustrations are conceptual and are not equal-area experimental samples.
- No photograph or figure from Lee et al. (2025) is reproduced on the page.

## Backing Flexibility

| File | Subject | Dimensions | Runtime use | Derivation |
| --- | --- | --- | --- | --- |
| `assets/images/刚柔对比.png` | Owner-supplied reference with rigid and flexible backing concepts | 1774 × 887 | Source only | Retained unchanged |
| `assets/backing-flexibility/backing-rigid.png` | Straight rigid backing above curved skin | 900 × 620 | Yes | Deterministic left-side split with transparent exterior background |
| `assets/backing-flexibility/backing-flexible.png` | Bending flexible backing above curved skin | 900 × 620 | Yes | Deterministic right-side split with transparent exterior background |
| `assets/backing-flexibility/rajabi-2016-figure-4.png` | Original Rajabi et al. (2016), Figure 4 | 1552 × 2287 | Yes | Downloaded unmodified from PLOS ONE under CC BY 4.0 |

- The two conceptual images share the same canvas size and 1:1 scale. Each retains the complete backing, three microneedles, skin layers, shadows and antialiased object edges.
- Background removal changes only the external near-white background to transparency. It does not redraw, resize, recolor or restructure the illustration.
- The concept images are not research photographs and are not presented as results from Rajabi et al. (2016).
- Figure 4 is an original experimental figure from the cited paper. It is labeled and attributed separately from the concept illustrations.

## Skin Conformity

| File | Subject | Dimensions | Runtime use | Derivation |
| --- | --- | --- | --- | --- |
| `assets/images/适应皮肤.png` | Owner-supplied transparent concept sheet with curved and wrinkled skin examples | 1774 × 887 | Source only | Retained unchanged |
| `assets/backing-flexibility/conformity-curved-skin.png` | Patch following gently curved skin | 900 × 620 | Yes | Deterministic left-side split with alpha cleanup and common canvas placement |
| `assets/backing-flexibility/conformity-wrinkled-skin.png` | Patch adapting to an uneven, wrinkled skin surface | 900 × 620 | Yes | Deterministic right-side split with alpha cleanup and common canvas placement |

- The two runtime images retain the source object pixels and use the same 900 × 620 transparent canvas and baseline.
- Recomputed deterministic crops match both runtime files pixel-for-pixel; the four conformance corners have zero Alpha.
- The images are conceptual comparisons and do not provide insertion-force, efficacy or clinical data.

## Functional Integration

| File | Subject | Dimensions | Runtime use | Derivation |
| --- | --- | --- | --- | --- |
| `assets/images/附件.png` | Owner-supplied concept sheet with four external modules | 1254 × 1254 | Source only | Retained unchanged |
| `assets/functional-integration/microneedle-patch.png` | Central nine-needle conceptual patch | 553 × 548 | Yes | Transparent derivative of the existing square backing illustration |
| `assets/functional-integration/fixation-frame.png` | Translucent fixation frame | 625 × 430 | Yes | Deterministic top-left module crop |
| `assets/functional-integration/sample-collection.png` | Transparent sample-collection chamber | 578 × 468 | Yes | Deterministic top-right module crop |
| `assets/functional-integration/electronic-module.png` | Circuit board, battery and connector | 623 × 432 | Yes | Deterministic bottom-left module crop |
| `assets/functional-integration/readout-interface.png` | Handheld readout with illustrative signal | 627 × 486 | Yes | Deterministic bottom-right module crop |

- The four external modules preserve the supplied object geometry and receive a consistent 30px transparent margin.
- The central patch is a transparent derivative of the existing project square-backing illustration.
- The exploded assembly is a conceptual composite. It is not a reconstruction of a patent drawing, one tested device or one experimental dataset.
- The readout trace is illustrative and does not represent measured data.

## A Case Study

| File | Subject | Dimensions | Runtime use | Derivation |
| --- | --- | --- | --- | --- |
| `assets/images/应用主图.png` | Owner-supplied transparent three-stage interstitial fluid sampling illustration | 1671 × 941 | Source only | Retained unchanged |
| `assets/case-study/isf-sampling.png` | Three-stage conceptual illustration: micropore formation, vacuum-assisted sampling and fluid collection | 1662 × 607 | Yes | Deterministic alpha cleanup and content-bound crop |

- Alpha values below 12 were cleared and isolated alpha components smaller than 25 pixels were removed.
- The crop retains a 12px transparent margin around the complete three-stage content.
- The runtime image has transparent corners and preserves the microneedles, vacuum chamber, skin cross-sections and droplets without stretching or redrawing.
- This is a simplified scientific illustration based on Samant et al. (2020), not the original paper figure or a photograph of the experimental device.

## Usage Notes

- The images are project-original assets supplied by the owner.
- The Introduction images were not color-corrected, regenerated, cropped or replaced.
- The How They Work delivered image is the project owner's supplied replacement asset and is not regenerated or repainted.
- The Delivery SVG update does not edit `skin-base.png` or `microarray.png`; both remain the shared visual baseline.
- Delivery does not depict a drug payload inside the solid needles. The yellow formulation appears only after the patch is withdrawn and does not indicate a drug-loaded needle matrix.
- The Types of Microneedles illustrations are not regenerated, cropped or replaced. CSS scales them inside square panels and preserves their transparency.
- The Backing Geometry crops are deterministic slices of the owner-supplied composite sheet; only crop boundaries and canvas placement changed.
- The Backing Flexibility concept crops are deterministic slices of the owner-supplied rigid/flexible comparison; only the split, transparent background and common canvas placement changed.
- The Skin Conformity crops are deterministic slices of the owner-supplied transparent comparison; only the split and common canvas placement changed.
- The Functional Integration modules are deterministic concept-image crops. They are not presented as external research figures.
- Rajabi et al. (2016), Figure 4 is reproduced without alteration under CC BY 4.0 and is not a project-generated illustration.
- The Introduction filenames were normalized to lowercase hyphenated names without changing file content or SHA-256 hashes.
- The specific generation tool and exact generation date still require confirmation from the project owner.

## Revision Notes

| Date | Change | Evidence |
| --- | --- | --- |
| 2026-12-10 | Delivery corrected to a Solid Microneedles Poke-and-Patch sequence: withdrawal transition, temporary microchannels, surface formulation, and dermal diffusion | Shared skin and microarray image files were not edited; drug-core count is 0; 1440×900, 390×844, route and reduced-motion checks completed |
| 2026-12-10 | Sampling clarified with local tip pools, in-needle liquid paths, upward arrows, and tip-directed gathering arrows | Shared skin and microarray image files were not edited; desktop, mobile, reduced-motion and branch regressions completed |
| 2026-12-10 | Needle Design added fixed single-needle shell and material textures derived from owner-supplied assets | No new AI image; shell outer outline comes from `hollow-microneedle.png`; only three active cavity crops remain |
| 2026-12-10 | Backing Geometry added three 800×640 conceptual backing crops | Original composite retained; no research images reused; desktop, tablet, mobile and enlarged-view checks completed |
| 2026-12-10 | Backing Flexibility added two 900×620 transparent conceptual crops and the original Rajabi et al. (2016), Figure 4 | Concept and experimental images are separately labeled; desktop, mobile, click/keyboard enlargement and source checks completed |
| 2026-12-11 | Skin Conformity added two 900×620 transparent conceptual crops | Deterministic reconstruction mismatches 0; desktop, mobile, reduced-motion and 200% reflow checks completed |
| 2026-12-11 | Functional Integration added four module crops and a transparent central patch | Routing, selection, desktop, mobile and reduced-motion checks completed; high-contrast remains untested; conceptual boundary visible on page |
| 2026-12-11 | A Case Study added a trimmed transparent ISF sampling illustration | Source retained; alpha noise removed; complete three-stage composition, route, desktop and mobile checks completed |
