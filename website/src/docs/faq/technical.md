---
title: Technical FAQ
description: "Technical details about Lumina — models directory, execution providers, the local backend, and the .lmi format."
---

# Technical FAQ

## Where does Lumina store its models?

The model directory can be changed in **Settings → Models**. Lumina uses the
`LUMINA_MODEL_DIR` environment variable when set; otherwise it uses the saved
setting or the platform default. See [Installing and managing models](/docs/guides/models/installation).

## What is an execution provider?

An execution provider determines whether ONNX Runtime runs a model on the CPU
or a supported GPU. The available providers depend on the installed build and
model. See [Execution providers](/docs/guides/models/execution-providers).

## Does Lumina run a server?

Lumina starts its local Python inference backend automatically. You do not
need to run it or connect to it manually. See the upstream
[architecture guide](https://github.com/lumina-tl/lumina/blob/main/docs/eng/development/architecture.md) for implementation details.

## What is inside a `.lmi` project file?

A `.lmi` file is a ZIP archive containing a manifest and project assets. Its
contents vary by project. API keys and provider secrets are not stored in the
project. See [The .lmi format](/docs/guides/project-files/format).

## How are translation API keys protected?

Keys are stored in Lumina's local secrets vault and are not included in
project files. They are used to authenticate requests to the provider you
configured. See [Translation providers and setup](/docs/guides/translation/providers).

## Which models does Lumina support?

See [Choosing models](/docs/guides/models/choosing-models) and review each model's license notes in **Settings → Models**.

## Can I use a local LLM for translation?

Yes. The **Custom** provider supports OpenAI-compatible services such as Ollama, LM Studio, and vLLM. Whether requests remain on your machine depends on where that service runs and how it is configured. See [Translation providers and setup](/docs/guides/translation/providers).

## How do I run Lumina from a source checkout?

See the upstream [development setup guide](https://github.com/lumina-tl/lumina/blob/main/docs/eng/development/setup.md) for current prerequisites and commands.
