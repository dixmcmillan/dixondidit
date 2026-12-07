---
title: Homelab
summary: One Proxmox server at home that runs storage, photos, home automation, and my coding agents, managed from a Git repo with Ansible.
status: active
started: 2026-07-10
tags: [Proxmox, Ansible, Tailscale]
draft: true
---

## Why I built it

I wanted my photos, documents, and home automation on hardware I own, and I wanted to be able to rebuild all of it from a repo when something breaks. In July 2026 I started managing it from Git.

## What runs on it

One Proxmox server, split into virtual machines by how sensitive the data is:

- **Storage.** TrueNAS with ZFS holds the files and the backups.
- **Home.** Home Assistant runs the lights and the alerts. Its automations live in Git.
- **Photos and cameras.** Immich for the photo library and Frigate for the cameras share a VM with the GPU.
- **Media.** Plex, an e-book library, and a dashboard.
- **Documents and health.** Paperless keeps scanned documents. My Apple Health data flows from the iPhone into InfluxDB, and Grafana charts it. These sit on their own VM, away from everything else.
- **Monitoring.** Prometheus, Alertmanager, and Grafana.
- **Agents.** A VM runs T3 Code and the coding agents I hand work to. See [the agent fleet](/projects/agent-fleet/).

## How I run it

- **The repo is the source of truth.** One YAML inventory describes every machine and service. Ansible applies it, and Docker Compose and systemd timers run the services.
- **Changes go through pull requests.** CI checks every change. I apply live changes from a clean, up-to-date `main`, and I can preview them from a branch first.
- **Nothing is meant to be public.** I use Tailscale for remote access, and no service is intentionally public-facing.
- **Backups get tested.** restic backs up the apps, and restore tests run against a separate copy.
- **Decisions get written down.** Each architecture decision is a short numbered record, 27 of them so far.

The priorities are written down too, in order: never lose data, never expose anything by accident, and keep recovery understandable. A few hours of downtime is fine.
