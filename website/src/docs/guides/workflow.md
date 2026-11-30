---
title: Translation workflow
description: How the Lumina pipeline works — detection, OCR, translation, inpainting, and typesetting — and how to edit each step.
---

# Translation workflow

Lumina automates the five stages of page translation, but treats automation as
a starting point rather than a final answer. Every stage produces editable
results, and a light human pass is expected to polish the output.

```text
Import → Detect → OCR → Translate → Inpaint → Typeset → Export
                    └──────── every step stays editable ────────┘
```

## The pipeline bar and presets

Lumina features a floating draggable pipeline pill with inline model selectors,
batch execution controls, and stage triggers with real-time streaming progress
per box and per patch.

- **Batch pipeline mode:** Toggle between **Single Page** and **Batch mode**.
  In Batch mode, the pipeline runs across all loaded pages with per-page stage
  completion markers so previously completed stages are skipped automatically.
- **Full Pipeline** — executes detection, OCR, translation, inpainting, and
  typesetting sequentially.
- **Clean Only** — runs detection and inpainting only, removing text while
  leaving the artwork cleaned for manual typesetting. Running Clean Only also
  prompts whether you wish to perform OCR and translation in the background.
- **Stage snapshots & auto-save:** The pipeline records history snapshots after
  each stage, pinpoints failing stages on error, and silently saves open `.lmi`
  projects on completion.
- **Post-inpaint box toggle:** Detection box visibility in the pipeline bar
  remains toggleable after inpainting for ongoing inspection.

Your chosen preset persists across sessions.

## 1. Text detection

Detection identifies text regions on each page and prepares bounding boxes for
subsequent stages. Lumina focuses exclusively on text boundaries to minimize
unnecessary compute:

- **`rtdetr`** (default) — fast, accurate bounding box detector licensed under
  Apache-2.0.
- **`rfdetr_seg`** (Koharu Layout RF-DETR Seg 2XL) — segmentation detector that
  produces tight polygon masks around text strokes, enabling the automatic
  **full-page inpaint mask**. Powered by FP16 weights to reduce VRAM consumption
  (~3.2 GB) and double inference speed.
- **Tiled text detection:** For tall vertical webtoons or high-resolution
  manhwa strips, Lumina automatically splits images into overlapping tiles and
  merges detections with Non-Maximum Suppression (NMS) for robust detection
  across long strips.

**Editing:** Use the **Select** (<kbd>V</kbd>), **Rectangle** (<kbd>R</kbd>), or
**Lasso** (<kbd>L</kbd>) tools to draw, adjust, or delete bounding boxes. Hold
<kbd>Shift</kbd> to merge or add to a selection, and <kbd>Alt</kbd> to subtract.
Converting selections to detection boxes keeps the active tool engaged for quick
multi-box creation. Edited boxes sync directly with OCR crop coordinates.

## 2. OCR

OCR extracts original text from detected regions:

- **`baberu`** — multilingual (Japanese / Chinese / English) fine-tuned for
  manga. Features 256-token decoding to prevent long dialogue cuts. Recommended default.
- **`manga-ocr`** — Japanese-focused engine handling vertical, horizontal,
  stylized, and handwritten text.
- **`ppocrv6`** — lightweight and fast on CPU, supporting 50+ languages.

**Editing & Normalization:** Edit text line-by-line in the sidebar or re-run OCR
per box. In **Settings → General**, you can configure automatic case
normalization (As-is, Lowercase, Uppercase).

## 3. Translation

Translation is the only step that communicates with external APIs. All other
stages run completely offline.

- Providers: **Google Gemini**, **OpenRouter**, **xAI / Groq**, or **Custom**
  (any local or self-hosted endpoint compatible with OpenAI `/v1/chat/completions`).
- System instructions can be customized with template variables
  `{{target_language}}` and `{{previous_line}}` to maintain narrative tone and
  character voice consistency.
- **Context-aware translation:** Re-translating a single line supplies the full
  page's dialogue context to the LLM, and cross-page context carries trailing
  dialogue lines across page boundaries.
- Bidirectional layer IDs ensure translations stay mapped to the correct bubbles
  even if layers or pages are reordered.

Read the [Translation settings](/docs/guides/translation) guide for detailed setup.

## 4. Inpainting and manual cleaning

Inpainting reconstructs artwork hidden under original text:

- **Solid-color bubble cleanup:** Uniform-background speech bubbles are cleaned
  directly without loading the LaMa ONNX model, speeding up cleanup and saving
  memory.
- **Inpaint retry variants & blending:** Right-click any inpaint mask in the
  sidebar to generate 3 AI cleanup variations and apply one or blend two
  together.
- **Direct inpaint mask editing:** Select an inpaint mask and use the brush or
  eraser to paint directly onto it with full undo/redo support.
- **Manual clean actions:** Select any area on the canvas and use the compact
  selection context bar to run **Clean area** (manual inpaint on selection) or
  **Erase area from masks** (clip unwanted mask portions).
- **Paint tools:** Fine-tune artwork with the **Brush** (<kbd>B</kbd>),
  **Eraser** (<kbd>E</kbd>), **Paint Bucket** (<kbd>G</kbd>), and
  **Eyedropper** (<kbd>I</kbd>). Brush size can be stepped with <kbd>[</kbd>
  and <kbd>]</kbd>, or adjusted via mouse scroll-wheel.

**Editing:** Inpaint masks are stored as individual layers with toggleable
visibility and adjustable opacity before export.

## 5. Typesetting & Drawing tools

Typesetting renders translated text back onto the canvas:

- **Rich text & typography:** Character-level formatting (multi-color,
  multi-font, weight, italic) via a movable formatting bar anchored above the
  active text box, with rotated in-place editing matching text slant.
- **Text gradients:** Configurable gradient fills and activation controls in
  the typography inspector.
- **Pen tool & vector shapes (<kbd>P</kbd>):** Bezier pen tool for creating
  freehand vector paths or editable vector shape layers with fill, stroke, and
  direct anchor/handle editing. Includes a Line mode with 45° angle snapping,
  dash presets (`Solid`, `Dashed`, `Dotted`, `Dash-Dot`), and stroke width up
  to 200 px.
- **Text behind objects:** Cut out foreground characters or artwork from
  selections so text layers sit behind page art.
- **Font Market & Recommendations:** Built-in catalog with 47 curated manga
  fonts (*Dialogue*, *Scream*, *Whisper*, *SFX*) and live search across 1,960+
  Google Fonts, supporting one-click in-app or user-space installation on
  Windows and Linux with instant glyph previews.
- **Layer locking & cross-page operations:** Lock/unlock toggle per layer to
  prevent accidental changes. Copy (<kbd>Ctrl</kbd> + <kbd>C</kbd>), cut
  (<kbd>Ctrl</kbd> + <kbd>X</kbd>), and paste (<kbd>Ctrl</kbd> + <kbd>V</kbd>)
  layers within a page or across different pages.
- **Dialogue group visibility:** Virtual Dialogues toggle in the layer list to
  show or hide all text layers at once.
- Automatic text **color** and **angle** detection (powered by `anglenet`, with
  a PCA heuristic fallback).
- **Auto-expand vertical text boxes:** Narrow vertical detection boxes
  automatically reflow into horizontal bubble proportions upon translation.

## Canvas navigation, layers, and resource management

- **Before / After preview toggle (<kbd>&#92;</kbd>):** Instant non-destructive
  preview of the unedited original page without modifying layer visibility.
- **Adaptive paint & text cursors:** Brush circles, crosshairs, and text I-beam
  cursors invert automatically against bright backgrounds for high visibility.
- **Selection auto-scroll:** Dragging rectangle, lasso, or crop selections near
  canvas edges automatically pans the viewport.
- **Numeric wheel adjustments:** Adjust sliders and number inputs (stroke width,
  brush size, opacity, hardness, tolerance) with the mouse wheel (hold
  <kbd>Shift</kbd> for larger increments).
- **Bottom page strip:** Drag and drop page thumbnails to reorder pages with
  a real-time insertion indicator. Right-click page thumbnails to close
  individual, other, or all open pages.
- **Resource monitor & RAM target:** Check live CPU load, system RAM, GPU VRAM
  (via NVIDIA NVML), and active loaded models directly in the status bar chip.
  Unload models with one click, configure the **Model RAM target** (min 4 GB,
  default 8 GB) in Settings → General, or remove individual models directly from
  the popover chip.

## Export

Export completed pages from the **Export** dialog (<kbd>Ctrl</kbd> + <kbd>E</kbd> /
<kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>E</kbd>):

- Flatten pages to **PNG**, **JPG**, or **WebP** (with quality and estimated file size preview).
- Combine project pages in sequence into a single **PDF** document.
- Export as layered Photoshop **PSD** documents with editable typography.
- Export dialogue text to `.txt` via **File → Export OCR text...**.

See [Projects & export](/docs/guides/projects) for export details and `.lmi` project storage.
