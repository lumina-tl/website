---
title: General FAQ
description: "Frequently asked questions about Lumina — what it is, its license, platforms, and privacy."
---

# General FAQ

## What is Lumina?

**Lumina** is a free, open-source desktop application for translating manga,
manhwa, and manhua. It automates the core pipeline — text detection, OCR,
translation, inpainting, and typesetting — but keeps every step editable:
full automation is rarely accurate enough, so a light human pass is expected to
polish the final result.

## Is my artwork uploaded anywhere?

Usually, page images stay on your computer: detection, OCR, and inpainting use
local models. There are two optional cloud paths: translation sends text to the
provider you configure, and **Cloud Generative Fill** sends the selected image
area and prompt to Cloudflare Workers AI. Local Generative Fill does not use
that cloud service. See the [Privacy Policy](/privacy/) and [Generative Fill
guide](/docs/guides/generative-fill/).

## Is Lumina open source?

Yes. The source code lives at
[github.com/lumina-tl/lumina](https://github.com/lumina-tl/lumina) and is
released under the [MIT License](https://github.com/lumina-tl/lumina/blob/main/LICENSE).

Model files are distributed separately and may have different license terms
or usage restrictions. Review the selected model's license notes in **Settings
→ Models** before downloading or using it.

## Which platforms does Lumina support?

Lumina currently publishes builds for **Windows** and **Linux**. See the
[Downloads page](/downloads/) for the available builds. macOS builds are not
listed in the upstream installation instructions; see the
[Installation FAQ](/docs/faq/install).

## Does Lumina need an internet connection?

Detection, OCR, inpainting, and typesetting can run locally once required
models are installed. Internet access is needed to download models and releases,
and to use cloud services such as translation providers or Cloud Generative
Fill. Local Generative Fill uses its downloaded model.

## Does Lumina require an AI provider or API key?

No. Detection, OCR, inpainting, and typesetting can run locally. Translation
providers and Cloud Generative Fill are optional; configure credentials only
for the cloud features you choose to use.

## Where can I report bugs or request features?

Open an issue on the [Lumina repository](https://github.com/lumina-tl/lumina/issues/new). If you can't use GitHub, email [lumina@navierr.dev](mailto:lumina@navierr.dev). For the release history, see the [Changelog](/changelogs/).
