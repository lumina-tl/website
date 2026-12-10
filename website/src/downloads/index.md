---
title: Download Lumina
description: Download the latest Lumina release for Windows and Linux.
---

<script setup>
import DownloadButtons from '@theme/components/DownloadButtons.vue'
</script>

# Download Lumina

Lumina is available for **Windows** and **Linux**. Both packages bundle the
application and its local Python backend — model files are downloaded on demand
from inside the app.

<DownloadButtons />

## Which build should I choose?

The operating-system selector above detects Windows or Linux automatically. Change it to view the other platform's builds. Current build names and installation guidance follow the [Lumina README](https://github.com/lumina-tl/lumina#installation).

::: info Nightly builds
Nightly builds are for testing changes from the main branch. Select **Nightly** above or change the update channel in **Settings → General**.
:::

## System requirements

- 64-bit **Windows** or **Linux** (`x86_64`, Wayland or X11)
- A GPU is optional; CPU inference is available
- Storage space for the app and models you choose to download
- Internet access for model downloads and provider-based translation

Models are **not** bundled with the release packages. On first launch, use
**Settings → Models** to download the ones you need.

## Verifying releases

Every release is published on GitHub, including the full changelog:

- [Lumina releases on GitHub](https://github.com/lumina-tl/lumina/releases)
- [Changelog](/changelogs/)
- [Project source code](https://github.com/lumina-tl/lumina)

See the [Installation FAQ](/docs/faq/install) for more details about the
installers, updates, and requirements.
