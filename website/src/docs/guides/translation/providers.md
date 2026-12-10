---
title: Translation providers and setup
description: "Open Settings → Translation to configure translation. Choose a provider, set the target language, configure that provider's model and credentials, then…"
---

# Translation providers and setup

Open **Settings → Translation** to configure translation. Choose a provider, set the target language, configure that provider's model and credentials, then save the settings. The default target language is English (`en`); choose a listed language or enter a custom language code.

## Choose a provider

- **Gemini** — Google Gemini API; requires a Gemini API key and model name.
- **OpenRouter** — requires an OpenRouter API key and model identifier.
- **Grok** — xAI/Groq provider integration; requires its API key and model identifier.
- **Custom** — an OpenAI-compatible service. Enter its base URL and model name. Services such as Ollama, LM Studio, and vLLM can be used; a key may be optional for local services.

The model field uses the provider's model identifier. Check the service's documentation for valid model names, API access, and pricing. Provider integrations load on demand.

## Credentials and privacy

API keys are stored in Lumina's local secrets vault, not in project files. Non-secret translation preferences are stored locally. Translation text is sent to the selected provider when you run translation; review that provider's privacy and data-retention terms before use. Local OpenAI-compatible services can keep requests on your machine, subject to how that service is configured.

## Translation instructions

The **System instruction** field applies globally across providers. Leave it empty to use Lumina's built-in default, or write a custom instruction for translation style and behavior. The editor supports `{{target_language}}` and `{{previous_line}}` variables. Use **Load** to restore the built-in instruction or **Clear** to return to the default behavior.

## How to get your API key

Each provider issues keys from its own dashboard. Generate a key, then paste it into **Settings → Translation**.

### Gemini (Google AI Studio)

1. Open <https://aistudio.google.com/app/apikey> and sign in.
2. Select **Create API key** and choose or create a Google Cloud project if prompted.
3. Copy the key, then in Lumina choose **Google Gemini** under **Settings → Translation** and paste it there.

See [Translation context and workflow](context.md) for how context is supplied and how to translate or retranslate dialogue.
