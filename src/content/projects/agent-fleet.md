---
title: Agent fleet
summary: How I hand work to coding agents. One repo of skills on every machine, GitHub issues as the queue, and pull requests I merge.
status: active
started: 2026-10-19
tags: [Claude Code, Codex, T3 Code]
draft: true
---

## Why I built it

I hand most of my coding to agents: Claude Code and Codex, driven through [T3 Code](https://github.com/pingdotgg/t3code). Each agent needs the same instructions and the same habits on every machine it runs on. Without that, every thread starts from scratch and every machine drifts.

## How it works

- **One repo of skills.** A skill is a Markdown file that teaches an agent one job, like filing a pull request or proving a change works. Every machine clones the repo and links the skills into place, so updating the fleet is a merged PR and a pull. It runs on two machines today: my laptop and a server at home.
- **Issues are the queue.** I write an issue with three parts: context, when it's done, and when to stop and ask. A scheduled job starts up to three ready issues at a time, each in its own thread and worktree.
- **Agents prove their work.** Before an agent opens a PR, it collects evidence it saw itself: the build, the tests, a screenshot. Each changed file gets a line in a proof ledger, and anything it couldn't prove gets flagged.
- **Another model reviews it.** A reviewer from a different model family checks the change. Riskier changes get a council of two.
- **I make two calls.** Is the issue clear enough to start, and is the PR ready to merge. "Full send" lets an agent merge once every check passes. "Full stop" brings it to ready and leaves the merge to me.

Ideas start in my reminders app. I tag the ones I want an agent to look at, and twice a day a job researches each one and replies with lettered options. I answer with one letter.

## Credit

The setup follows Theo Browne's fleet for T3 Code. About half the skills are adapted from his public [tstack](https://github.com/t3dotgg/tstack). The rest are mine: the proof ledger, the queue, the inbox pass, and the scripts that keep every machine current.

The repo is private for now because it names my machines.
