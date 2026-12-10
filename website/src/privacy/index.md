---
title: Privacy Policy
description: How Lumina and this website handle your data.
---

# Privacy Policy

Lumina is a **local-first desktop application**. The overwhelming majority of
what it does happens entirely on your computer, and it has no accounts, no
cloud sync, and no telemetry.

This page explains what data the app and this website touch, and where data
may leave your machine.

## The Lumina app

### Everything runs locally

Text detection, OCR, inpainting, typesetting, and local model inference run on
your own machine. Project files stay on your disk. Lumina does not upload them
as part of the local workflow. If you choose a cloud feature, the data described
below is sent to that service.

### Translation and cloud processing

Translation is optional. When you translate, Lumina sends the text being
translated and its configured context to the provider you selected. Review that
provider's privacy and data-retention terms; a self-hosted provider may process
requests locally depending on how it is configured.

Generative Fill can run locally with its downloaded model or use Cloudflare
Workers AI. In Cloud mode, Lumina sends the selected page image area and prompt
to Cloudflare for processing. Review [Cloudflare's privacy policy](https://www.cloudflare.com/privacypolicy/)
and configure the feature only if you agree to that processing. Other local
workflow steps do not require sending page images to these services.

### Credentials

Translation provider keys and Cloudflare credentials are stored in Lumina's
local secrets vault and are not included in project files (`.lmi`). Credentials
are used to authenticate requests to the service you configure.

### Model downloads

Models are downloaded on demand from their respective public sources (for
example Hugging Face) when you install them through **Settings → Models**.
Lumina does not collect information about which models you use.

### Updates

When checking for updates, the app queries the public GitHub Releases API for
the `lumina-tl/lumina` repository.

## This website

This website is a static site and does **not** use analytics, advertising, or
third-party trackers, and it does not set cookies. If you contact us through
the GitHub repository, GitHub's own privacy policy applies to that interaction.

## Contact

If you have privacy concerns, open an issue in the
[Lumina repository](https://github.com/lumina-tl/lumina/issues/new). If you
can't use GitHub, email [lumina@navierr.dev](mailto:lumina@navierr.dev). You
can also review the [source code](https://github.com/lumina-tl/lumina).
