# Photo enhancement — 8 November 2026

The user explicitly chose AI enhancement after being told that it may reconstruct fine details. Built-in ImageGen edits were used for source images below 3840px on their longest side. Original photos and generated PNG intermediates remain in the local, Git-ignored `source-photos` folder. Native 4096px photos use the original source without AI. `photo-quality.json` records original, restoration, and exported dimensions and the method per asset.

## Shared restoration prompt

Restore and upscale this exact real solar project photograph to a 4K-quality master, 3840 pixels on its longest side, preserving the exact aspect ratio and complete framing. Improve photographic clarity, remove compression artifacts and gently improve natural exposure. Preserve ALL equipment counts, panel layout, people identities and poses, wiring routes, architecture, readable brands and label text, colors and perspective. Do not add, remove, redesign or beautify the installation. Do not replace faces or invent text. Conservative photographic restoration only, not a new scene. One photograph, no collage or border. If the input itself is a collage, preserve its exact panels and their content.

## Hero restoration prompt

Enhance and upscale this exact real solar installation photograph for a website hero. Output 4K, 3840 pixels wide, preserving the original 2048:917 aspect ratio and entire original composition without cropping. Restore fine photographic sharpness, reduce JPEG compression artifacts, gentle natural clarity and dynamic range. STRICT conservation: keep all people, faces, clothes, poses, rooftops, panel count and panel layout, electrical cables, trees, power lines, shadows, colors, perspective and camera tilt exactly as the reference. Do not add or remove anything, do not invent panel cells or change architecture. This is a photo restoration, not a new scene. Output a single enhanced photograph.

# Team portrait restoration — 18 December 2026

Conservative photographic restoration of the five organization-chart leadership portraits (`filemar-ocon.png`, `terrence-gocoyo.png`, `jose-vinarao.png`, `berverly-sayson.png`, `jezzaline-remedio.png`). Untouched `52x52` / `44x44` source PNGs are preserved in local, Git-ignored `source-photos/team-originals/`, and `1024x1024` `image-generator` studio restoration masters are archived in `source-photos/team-restored/`. Each asset was downscaled via `sharp` (`srgb`, `lanczos3`) to a centered `256x256` PNG in `public/team/` for crisp circular (`border-radius: 50%`) rendering at `40px–52px` up to 3x Retina density (`jezzaline-remedio` uses a centered `896x896` head-scale extract to align framing parity across department heads; `jose-vinarao` preserves full top headroom).

## Shared team portrait restoration prompt

Conservatively restore and upscale this low-resolution head-and-shoulders portrait to a studio-clear `1024x1024` headshot suitable for circular avatar framing. Strict conservation: preserve each person's exact identity, facial structure, eyes, expression, hair, glasses (if worn), and clothing exactly as in the source reference. Replace pixelated corners or outdoor background clutter with a clean, bright, neutral light studio backdrop. Natural photographic lighting and clarity only; no stylized filters, no invented features, and no distortion.
