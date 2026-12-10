---
title: Translation
description: "Lumina translates text detections into the target language using the configured provider. Translate a page after OCR, then review and edit the resulting…"
---

# Translation

Lumina translates text detections into the target language using the configured provider. Translate a page after OCR, then review and edit the resulting dialogue layers before exporting. You can also retranslate an individual line from its layer editor.

- [Providers and setup](providers.md) — choose a service, set the target language, model, API key, and optional translation instructions.
- [Translation context and workflow](context.md) — translate a page, retranslate one line, and understand the dialogue context sent with each request.

Translation is separate from local OCR, inpainting, and typesetting. See [Text layers](../layers/text.md) for editing translated dialogue and [Project files](../project-files/) for project-stored settings.

## How to get your API key

Each provider issues keys from its own developer dashboard. Generate a key, then paste it into **Settings → Translation**.

### Gemini (Google AI Studio)

1. Open <https://aistudio.google.com/app/apikey> and sign in.
2. Select **Create API key** and choose or create a Google Cloud project if prompted.
3. Copy the key, then select **Google Gemini** in Lumina's **Settings → Translation** and paste it there.
