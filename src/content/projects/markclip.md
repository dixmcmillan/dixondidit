---
title: Markclip
summary: A macOS video editor for marking up training videos. Pause, draw on the frame, and the drawing plays back as a timed clip.
status: active
started: 2026-09-25
repo: https://github.com/dixmcmillan/markclip
tags: [Swift, macOS]
draft: true
---

## Why I built it

I mark up training videos: pause on a moment, draw on it, keep going. Premiere and Resolve can do that, but they are a lot of program for one job. I wanted a small editor built around that one workflow.

Markclip started as a fork of [macshot](https://github.com/sw33tLie/macshot), an open-source screenshot tool for macOS that has a video editor inside it. I took that editor and turned it into its own app.

## What it does

- **Pause and annotate.** Draw over the current frame with arrows, shapes, text, and numbered markers. The drawing becomes a timed clip, with an optional freeze-frame hold.
- **Animated entrances and exits.** Lines and arrows can draw themselves on. Annotations can pop, slide, wipe, or fade.
- **Overlays.** Motion graphics with transparency (ProRes 4444 or HEVC with alpha) and still images sit on top of the video.
- **Keyframes.** Move, scale, rotate, and fade drawings and overlays over time, with easing.
- **One-key export.** Presets cover a local archive copy, an upload to Cloudflare Stream, and GIF loops for Cloudflare Images. ⌘S runs the last preset you used.

## Where it stands

I build it from source and run it on my own Mac. There is no download or release. The code is public under GPL-3.0, the same license as macshot.

Next on the roadmap: transcription with Apple's newer speech API, a multi-track timeline, and recording voiceover inside the editor.
