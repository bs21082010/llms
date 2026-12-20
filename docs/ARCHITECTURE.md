# Architecture Overview

**BitBox AI** is intentionally engineered as a **zero-build, zero-dependency, ES5-compatible single-file web application** (`index.html`) paired with optional Progressive Web App (`manifest.json`, `sw.js`, `icon.svg`) and container deployment configs (`Dockerfile`, `nginx.conf`, `vercel.json`).

## High-Level Component Diagram

```mermaid
flowchart TD
    User["User (Win7 32-bit / Old Android / Desktop)"] --> UI["Single-File UI Shell (index.html)"]
    UI --> Scene3D["Pure Canvas 3D Workspace Engine"]
    UI --> Bit3D["3D Quantization Memory Cube"]
    UI --> Store["Browser Storage (localStorage / Session Memory)"]
    UI --> MD["XSS-Safe Markdown Renderer"]
    UI --> Adapter["Multi-Provider LLM Adapter"]

    Adapter -->|Stream SSE or XHR Fallback| Cloud["Cloud APIs (OpenRouter, Groq, Gemini, OpenAI, HF)"]
    Adapter -->|HTTP Localhost / LAN| Local["Local Inference (Ollama, llama.cpp, BitNet)"]
    Adapter -->|Offline| Demo["Built-in Demo Helper"]

    UI -.->|When served over HTTP/HTTPS| SW["Service Worker Offline Cache (sw.js)"]
```

## Key Design Decisions

### 1. Legacy-First Runtime (ES5 + Pure CSS)
- Written strictly in **ECMAScript 5** (`var`, classic `function`, `for` loops) — verified automatically by `tests/smoke.test.js` in GitHub Actions CI.
- Avoids external CDNs, icon libraries, WebGL, and modern-only CSS selectors (`:has()`, `color-mix()`, `backdrop-filter`).
- Enables reliable execution on **Windows 7 32-bit browsers**, older Android WebViews, and modern desktops.

### 2. Pure 2D-Canvas 3D Projection Engine
Instead of shipping ~600 KB of Three.js or relying on WebGL drivers that frequently fail on legacy hardware, both 3D systems use lightweight **3D rotation matrices + perspective projection** on standard HTML5 2D `<canvas>`:

- **Main 3D Workspace (`#space3dCanvas`)**:
  - Perspective floor grid, depth-projected starfield, pulsing wireframe BitBox Core cube, dual counter-rotating orbital energy rings, and 8 clickable depth-sorted LLM station nodes.
  - Supports three view modes: **`3D` Studio** (floating layered chat), **`Orbit`** (interactive 360° camera + node launcher), and **`2D`** (stops `requestAnimationFrame` completely for 0% idle overhead).
- **Bit-Size Quantization Cube (`#bit3dCanvas`)**:
  - Visualizes model weight footprint (`0.5B–70B` across `1.58-bit` to `16-bit`) as stacked 3D memory layers inside a **2 GB Windows 7 32-bit reference cage**.
  - Renders only while the Bit Guide modal is open.

### 3. Multi-Provider Adapter & Networking Resilience
- Normalizes requests across **OpenAI-compatible endpoints** (OpenRouter, Groq, OpenAI, Hugging Face, Ollama, `llama.cpp`, custom URLs) and **Google Gemini's native `generateContent` API**.
- Uses `fetch` + `ReadableStream` SSE token streaming when supported, automatically falling back to `XMLHttpRequest` on legacy browsers.
- Detects `https://` → `http://127.0.0.1` mixed-content scenarios and surfaces an actionable warning.

### 4. Client-Side Security Model
- Zero backend telemetry: API keys are sent strictly to the user-selected provider endpoint.
- Users can toggle persistent storage (`localStorage`) vs. session-only memory.
- All model output is HTML-escaped **before** Markdown formatting, and links are restricted to `http://`, `https://`, and `mailto:`.

### 5. Offline PWA & Multi-Platform Deployment
- `sw.js` caches core assets (`./`, `./index.html`, `./manifest.json`, `./icon.svg`) strictly when hosted over HTTP/HTTPS (never throws errors when opened via `file://`).
- Ready out of the box for **GitHub Pages**, **Vercel** (`vercel.json`), and **Coolify / Docker** (`Dockerfile` + `nginx.conf` + `/health`).
