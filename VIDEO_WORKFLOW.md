# How the drone film was made
**This is not real drone footage.** It is an AI-assisted cinematic reconstruction from still photographs. The site says so beside the film.

No generative video model was used: the connected Higgsfield account has no credits, Figma Weave was not linked, and buying credits was ruled out. Everything ran on this computer, so nothing in the film is invented beyond small filled edges.

## Steps (`../video-source/drone-film/`)
1. `prep.py` crops the watermark and prepares each photograph. Small brochure pictures were enlarged with Real-ESRGAN.
2. `depth.py` estimates distance for every pixel with Depth Anything V2 Small.
3. `film.py` turns each photograph into a 3D surface, moves a virtual camera over it, and joins the shots frame to frame:
   - **match:** the last frame is lined up with the next photograph by shared details (5 joins);
   - **push:** a fast forward move carries into the next shot;
   - **frame:** the camera flies through the three logo frames.
4. ffmpeg encodes the final files.

## Shots (start time in seconds)
0 ridge, 2.7 aerial of the lot, 7.0 roofs, 11.6 approach road, 13.7 and 15.6 gate, 17.3 to 21.8 studio lane, 24.1 on set, 27.0 covered stage, 31.2 to 35.9 yard, 37.8 inside a floor, 40.3 rehearsal hall, 42.4 corridor, 44.2 make-up room, 46.1 aerial pull-back, 51.7 end.

## Render again
```
python film.py plan
python film.py render 1920 1080 30 0 51.72 out/land_master.mp4
python film.py render 720 1280 30 0 51.72 out/port_master.mp4
```
Needs Python with numpy, opencv, moderngl and onnxruntime, plus ffmpeg and a graphics card.

## If you later buy a video model
Use neighbouring photographs as first and last frame, for example `src/w20` to `src/w22`, with: "Slow drone move forward along the road towards the gate. Keep buildings, colours and signs exactly as they are. No people added." Check each clip against the photographs before using it.

## Second edit (25 December 2026, current)
The first edit (below-listed `film.py`, the 144-still scroll sequence and the coloured-frame joins) was replaced: its large moves stretched the edges of the photographs. It is kept in `../backups/2026-12-25-v1/`.

1. The phone photographs were enlarged with Real-ESRGAN and mixed with the originals.
2. `prep2.py` sharpens them, softens the depth maps and writes `public/media/flight/`.
3. `film2.py` renders slow, steady moves at 60 frames a second, joined by plain dissolves. `render2.sh` runs and encodes everything.
4. On the site, `src/components/Flight.jsx` draws the same camera live in WebGL, so scrolling is not tied to a fixed set of stills.

Limit: the brochure's aerial pictures are only about 859 pixels wide, so the aerial shots stay wide and slow. Real drone footage, or the original aerial files, would improve them most.
