# Paper cutout documentary pipeline

Turns a Dreaming Myths Stories episode (narration MP3 + script PDF + storyboard sheet) into a paper-cutout animated documentary with Remotion.

- `template/` – Remotion project (scenes, character, sets, plan, render + check scripts). Renders 720p by default.
- `episodes/NN/` – cached transcript, chapter times, pause list and scene plan per episode, so re-edits skip transcription and planning.
- `skill/SKILL.md` – the Claude skill that describes the full workflow.

Quick start: see `skill/SKILL.md`.
