---
name: paper-cutout-documentary
description: Edit one of khalid's Dreaming Myths documentary episodes (MP3 + PDF script + storyboard sheet) into a full paper-cutout animated 16:9 video with Remotion, then bug check it.
---

# Paper cutout documentary edit

Turns one episode (narration MP3 + script/design PDF + storyboard sheet JPEG) into a finished 16:9 YouTube documentary in a handmade paper-cutout style. Render at **1280x720** (khalid's choice from episode 07 on; episode 06 was 1080p). The MP3 is the timing master: never cut, stretch or reorder the narration.

## Inputs (on khalid's computer)
- `C:\Users\localadmin\Desktop\Doku mp3+pdf\Documentery_MP3\NN_<title>.mp3`: use the top-level file, not the `before_*` or `originals_*` subfolders.
- `...\dukumentery_PDF\NN_<title>_Paper_Cutout_Animation_Intro_Outro.pdf`: script, chapters, sources, design brief, palette, intro/outro text.
- `...\bilder\Neuer Ordner\NN_<title>_...jpeg`: the correct storyboard sheet (12 panels, 6x2). The files directly in `bilder\` can be mismatched (06 there showed episode 15), so check the "EPISODE NN" title on the sheet.
- Request folder access to `C:\Users\localadmin\Desktop\Doku mp3+pdf` once, then stage the three files with device_stage_files.

## Cache first (faster, cheaper)
Look in `Documentery_MP3\_cache\NN_*` (and the repo's `episodes/NN/`) before doing any work. If `NN_transcript.json`, `NN_chapters.json`, `NN_pauses.txt` or `NN_scene_plan.ts` exist, reuse them and skip transcription and planning. For a change request, edit only the affected beats in the plan and re-render only the affected parts (render.sh skips parts that already exist; delete only the changed `parts/pXX.mp4`).

## Template
The code is in the private GitHub repo (`template/`). A copy is also in project files: `/mnt/project-files/paper-doc-pipeline/paper-doc-template.tgz`. Install with `npm i remotion@4 @remotion/cli@4 @remotion/renderer@4 @remotion/bundler@4 react@18 react-dom@18 @fontsource/barlow-semi-condensed`.

## Steps
1. **Read the PDF fully**: script chapters, palette, the 24-beat motion plan, sources list, intro/outro voiceover. Read the storyboard sheet and note the character design, the setting and the 12 panel captions.
2. **Transcribe with timestamps** (skip if cached). HuggingFace is blocked, so get Whisper from GitHub: `curl -L -o m.tar.bz2 https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-base.en.tar.bz2` and `pip install sherpa-onnx`. Convert the MP3 to 16 kHz mono wav and find pauses with `silencedetect=noise=-18dB:d=0.25`. The narration has a music bed, so -30dB finds nothing. Then run `python3 asr.py audio16k.wav sil-18.txt transcript.json`, which takes about 2 min for 35 min. Find exact chapter starts with `dec.py` on small windows. The MP3 starts with the intro pickup voiceover, so chapter 1 is not at 0:00.
3. **Crop the 12 storyboard panels** to `public/panelNN.jpg`. The sheet is 2720x1530. In 2000-wide coordinates the panels sit at x = 38,362,686,1010,1334,1658 and y = 38,573, each 303x466, so multiply by 1.36. Use them on the chapter title cards.
4. **Adapt the look**: update the palette and character (coat, hair, skin) in theme.tsx and Person.tsx, and the main set in Sets.tsx, to match the sheet.
5. **Write `src/plan.ts`**: one beat every 8 to 18 s (about 140 for 35 min), each `[startSec, type, props, caption]` with times from the transcript. Scene types: street, carIn, door, chapter, cards, split, source, question, tower, scale, path, doors, step, talk, calendar, maze, page, box, web, map, landscape, end.
   - Captions 2 to 6 words.
   - Source cards only for sources in the PDF.
   - Follow the brief's ethics: no blaming imagery, no chains, harm shown as outside barriers, no invented data.
6. **Static check**: `node check_plan.mjs`.
7. **Look check**: `./stills.sh <secs...>`, make contact sheets with PIL and look at them. Fix overlaps and mirrored text.
8. **Render**: the composition runs at 12 fps for a stop-motion feel. `nohup ./render.sh &` renders 3200-frame parts at `--scale=0.6667` (720p), joins them, lays the MP3 under it and writes 24 fps H.264 (CRF 27, `-tune animation`) with AAC audio.
9. **Save the cache**: copy the transcript, chapters, pauses and plan to `Documentery_MP3\_cache\NN_*` and to the repo `episodes/NN/`. Commit and push.
10. **Bug check the finished file**:
    - ffprobe duration matches the MP3 (within 0.2 s), and both streams are there.
    - `blackdetect` and `freezedetect=n=0.001:d=25` find nothing unexpected.
    - Grab one frame per chapter plus the end screen and look at them.
11. **Deliver**: device_commit_files reads at most 25 MB from a staged path. Split the file with `ffmpeg -f segment -segment_time 75 -reset_timestamps 1 -c copy`, commit the parts to `Doku mp3+pdf\videos\_partsNN\`, then join them on the device with `ffmpeg -f concat -c copy` into `videos\NN_<title>_FINAL.mp4`. Also write `videos\NN_youtube_chapters.txt`.

## Notes
- khalid writes short messages with typos. "Edit the whole video" means the full episode.
- For a new style, make a 20 s test first and do the full edit after his OK.
