# Changelog

All notable changes to **BitBox AI (`bs21082010/llms`)** are documented in this file.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/).

## [2.0.0] - 2026-12-20

### Added
- **3D Quantized Memory Cube Visualizer** (`#bit3dCanvas`) inside the Bit-Size & RAM Guide showing model layers and scale against a 2 GB Windows 7 32-bit reference cage.
- **Dual counter-rotating 3D orbital energy rings** around the central BitBox Core cube.
- **3D elevation & depth polish** across modals, composer dock, sidebar cards, buttons, and a quick **3D Orbit Stage** launcher card in the sidebar footer.
- **Automated test suite** (`tests/smoke.test.js`) verifying file presence, JSON/SVG/Nginx/Dockerfile validity, HTML/JS ID integrity, duplicate declarations, JS syntax, and strict ES5 compliance.
- **GitHub Actions CI workflow** (`.github/workflows/ci.yml`).
- Graduate-level repository documentation: `docs/ARCHITECTURE.md`, `CONTRIBUTING.md`, `SECURITY.md`, `CHANGELOG.md`, `.editorconfig`, `.gitignore`.

### Fixed
- Removed duplicate `var STORAGE_ACTIVE` declaration in `index.html`.
- Added legacy `window.webkitURL` and `data:` URI fallback in `downloadFile()` for older browsers.
- Updated `manifest.json` SVG icon size descriptor to `"any"` for broader PWA install compatibility.

## [1.2.0] - 2026-12-20

### Added
- **Coolify / Docker deployment support**: minimal `Dockerfile` (`nginx:alpine`), `nginx.conf` with `/health` check and PWA headers, and `.dockerignore`.
- **Vercel deployment config**: `vercel.json` with `Service-Worker-Allowed`, `no-cache` for `sw.js`, and `manifest.json` MIME type.

## [1.1.0] - 2026-12-20

### Added
- **Interactive 3D Workspace Engine** (pure HTML5 2D-canvas 3D projection — zero WebGL / zero external libraries).
- Top-bar view switcher: **`3D`** (Studio), **`Orbit`** (interactive 360° camera with clickable provider/tool nodes), and **`2D`** (zero-overhead fallback).

## [1.0.0] - 2026-12-20

### Added
- Initial release of **BitBox AI** single-file responsive web app (`index.html`).
- Multi-provider support (Demo Mode, OpenRouter, Groq, Gemini, OpenAI, Hugging Face, Ollama, `llama.cpp` / BitNet, Custom OpenAI-compatible).
- Streaming SSE with automatic `XMLHttpRequest` fallback.
- Interactive Bit-Size Quantization & RAM Calculator (`1.58-bit` to `16-bit`, `0.5B` to `70B`).
- PWA companion files (`manifest.json`, `sw.js`, `icon.svg`) and `README.md`.
