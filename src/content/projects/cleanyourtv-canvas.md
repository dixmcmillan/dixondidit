---
title: CleanYourTV on a Hisense CanvasTV
summary: A CleanYourTV profile for the US Hisense CanvasTV S7N, with an Art button fix I still need to test.
status: paused
started: 2026-10-25
repo: https://github.com/dixmcmillan/cleanyourtv/tree/hisense-canvas-hengshan/examples/hisense-canvas-hengshan
tags: [Android TV, ADB]
draft: true
---

## What CleanYourTV is

[CleanYourTV](https://github.com/Gathin23/cleanyourtv) is Gathin23's open project for cleaning up Android and Google TVs over Wi-Fi. You point a coding agent at the TV over ADB. It disables the ads and preloaded apps and installs a clean launcher. Nothing gets uninstalled, so one command puts it all back. The repo collects profiles for hundreds of TV models from people who ran it on their own sets.

## What I added

A profile for the US Hisense CanvasTV S7N, Hisense's art TV running Google TV. I started from the profile for the Hisense U75, which runs the same board and firmware, and checked the CanvasTV package by package.

The Art button took the most work. I traced it through the system log: the remote sends keycode 708, a Hisense service catches it and hands it to the stock launcher, and the launcher opens Art Mode. CleanYourTV disables that launcher, so the Art button would go dead. The profile maps 708 straight to the Art Mode app instead.

The notes also record the picture-mode numbers, which Settings changes through a private call, and that the TV stops answering ADB when it is off. A home-automation routine has to wake it with Wake-on-LAN before it sends keys.

## Where it stands

Paused. I ran the cleanup with the stock launcher left on, so the Art button mapping is still untested. CleanYourTV asks you to live with a profile for a few days before you send it upstream, and I have a short checklist to finish first: the Art button, the motion and light sensors, and what the TV does at power-on. Until then it lives on a branch in my fork.
