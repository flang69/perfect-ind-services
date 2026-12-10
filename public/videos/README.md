# Cinematic hero video placeholders

Place your short, muted loops in this directory using these exact names:

- `scene-travel.mp4` and optionally `scene-travel.webm`: misty mountain lake, moving cloud, or a quiet road through the hills.
- `scene-wood.mp4` and optionally `scene-wood.webm`: timber cutting, sanding, joinery, sawdust in warm light, or a wooden crate being assembled.
- `scene-farm.mp4` and optionally `scene-farm.webm`: green fields at sunrise, crop rows, sowing, or farmers harvesting.

## Footage tips

- Free stock footage options include Pexels Videos, Pixabay, and Coverr. Check the current license for the specific clip before using it commercially. Search for: misty mountain lake drone; woodworking sawdust close up; sunrise farm field.
- Real workshop and farm footage can build trust. A 10-second phone clip shot in landscape works well after compression.
- Keep clips 8-10 seconds, 720p or 1080p, landscape 16:9, without audio, and under 4 MB each.

Use footage you own or are licensed to use. The first video loads first; scenes 2 and 3 are requested after the first video starts. On touch/mobile, slow connections, or reduced-motion preferences, the local poster images are shown instead.

Current local hero posters are `/images/hero-wood-crate.webp` and `/images/hero-farm-sunrise.webp`. The travel poster retains the original mountain-lake image.

Quick MP4 compression (H.264, silent):

```sh
ffmpeg -i input.mp4 -vf "scale=1280:-2" -an -crf 28 -preset slow output.mp4
```

CRF quality settings can produce files over 4 MB depending on the footage. Check the output size; use the bitrate-capped command below when you need a predictable size target.

MP4 compression with a bitrate cap:

```sh
ffmpeg -i input.mov -t 10 -vf "scale='min(1280,iw)':-2,fps=24" -an -c:v libx264 -profile:v main -pix_fmt yuv420p -b:v 2300k -maxrate 2800k -bufsize 5600k -movflags +faststart scene-travel.mp4
```

Optional WebM version:

```sh
ffmpeg -i input.mov -t 10 -vf "scale='min(1280,iw)':-2,fps=24" -an -c:v libvpx-vp9 -b:v 0 -crf 34 -deadline good -cpu-used 2 scene-travel.webm
```

Check the resulting file size after encoding; if it is over 4 MB, reduce `-b:v` (MP4) or raise `-crf` (WebM), or shorten the clip. Repeat with the output names `scene-wood` and `scene-farm`.
