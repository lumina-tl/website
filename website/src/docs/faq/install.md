---
title: Installation FAQ
description: "Frequently asked questions about installing and updating Lumina."
---

# Installation FAQ

## Which build should I download?

Use the OS-aware selector on the [Downloads page](/downloads/) to see the
current Windows or Linux release options. For up-to-date filenames and install
steps, follow the [Installation section in the Lumina README](https://github.com/lumina-tl/lumina#installation).

## What are the system requirements?

- 64-bit **Windows** (10 or newer recommended) or 64-bit **Linux** (`x86_64`,
  Wayland or X11)
- A GPU is optional — CPU-only machines work, just slower
- Free disk space for the app and any models you download (some models exceed
  1 GB)
- An internet connection for model downloads and AI translation

## Do the installers include the AI models?

No. Models are downloaded on demand from inside the app
(**Settings → Models**) or placed manually in the models directory. See
[Models guide](/docs/guides/models/).

## How do I update Lumina?

Follow the in-app update prompt or download the latest release from
[GitHub Releases](https://github.com/lumina-tl/lumina/releases) or the
[Downloads page](/downloads/). Update channel availability and behavior may
differ by platform and release; see the current upstream [README](https://github.com/lumina-tl/lumina#installation).

## Is Lumina available for macOS?

Not yet. Current builds target Windows and Linux. There is no published
timeline for macOS — follow the repository for announcements.

## Can I run two Lumina installs side by side?

You can install the DirectML and CUDA variants separately if you want to
compare them, but keep in mind they share the same app data directory unless
you override it with `LUMINA_MODEL_DIR` for the models folder.

## Do I need to install Python or ONNX Runtime myself?

For standard releases, follow the packaging instructions in the upstream
[README](https://github.com/lumina-tl/lumina#installation). Development setup
is covered by the upstream [development guide](https://github.com/lumina-tl/lumina/tree/main/docs/eng/development).
