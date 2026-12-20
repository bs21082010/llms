# BitBox AI — Universal 3D LLM Workspace

![CI](https://github.com/bs21082010/llms/actions/workflows/ci.yml/badge.svg)
![License: MIT](https://img.shields.io/badge/License-MIT-0284c7.svg)
![Dependencies: Zero](https://img.shields.io/badge/Dependencies-Zero-22c55e.svg)
![Runtime: ES5 Legacy-Safe](https://img.shields.io/badge/JS-ES5%20Legacy--Safe-f59e0b.svg)
![PWA: Ready](https://img.shields.io/badge/PWA-Installable-38bdf8.svg)

A **zero-install, single-file, interactive 3D LLM Workspace** engineered to run smoothly across **Windows 7 (32-bit)** laptops, **outdated Android phones** (installable like an `.apk` via PWA), and **modern desktop monitors**.

Everything lives in **`index.html`** with **zero external CDNs, fonts, WebGL drivers, or build steps**.

---

## Key Capabilities

| Area | Details |
| ---- | ------- |
| **3D Workspace Engine** | Pure HTML5 2D-canvas 3D projection (zero WebGL / zero Three.js): perspective floor grid, depth-sorted starfield, pulsing wireframe BitBox Core, dual orbital energy rings, and 8 clickable LLM station nodes. |
| **View Mode Switcher** | **`3D`** (floating layered chat studio) &bull; **`Orbit`** (interactive 360° camera + clickable nodes) &bull; **`2D`** (stops render loop completely for 0% idle CPU/GPU usage). |
| **3D Bit-Size Memory Cube** | Interactive 3D voxel stack inside the **Bit-Size & RAM Guide** comparing `0.5B–70B` models at `1.58-bit` to `16-bit` against a **2 GB Windows 7 32-bit reference cage**. |
| **Universal LLM Hub** | Built-in **Demo Mode** (offline), **OpenRouter**, **Groq**, **Google Gemini** (native API), **OpenAI**, **Hugging Face Router**, **Local Ollama**, **Local `llama.cpp` / BitNet / LM Studio**, and any **Custom OpenAI-Compatible** endpoint. |
| **Legacy-Safe Networking** | Live SSE token streaming (`fetch` + `ReadableStream`) with automatic **`XMLHttpRequest` fallback** for older browsers, plus mixed-content detection. |
| **Chat & Data Tools** | Multi-chat sidebar (search, rename, delete), XSS-safe Markdown + code copy, text/code attachments (≤ 200 KB), Dark/Light themes, Export/Import JSON, Export Markdown, and `localStorage` vs session-only API key storage. |

---

## Quick Start

### 1. Windows 7 32-bit & Desktop (Offline / Zero Install)
1. Download or clone this repository.
2. Double-click **`index.html`** to open directly in your browser (works over `file://`).
3. Click **Settings** (or switch to **Orbit** and click any glowing node) to connect a cloud or local LLM.
4. For very low-RAM machines, switch to **`2D`** in the top bar or check **Lite Mode** in Settings.

### 2. Android Phone (Install Like an `.apk`)
Host the repo via any platform below, open your live HTTPS URL in Chrome/Firefox, and tap **Menu → Add to Home screen** (or **Install App** in the sidebar).

### 3. Cloud / Self-Hosted Deployment

| Platform | Setup |
| -------- | ----- |
| **Vercel (1-click)** | [Deploy `bs21082010/llms` on Vercel](https://vercel.com/new/import?s=https://github.com/bs21082010/llms) — zero build command; uses `vercel.json` for PWA & security headers. |
| **Coolify / Docker** | Add `https://github.com/bs21082010/llms` (`main`), **Build Pack:** `Dockerfile`, **Port:** `80`, **Health Check:** `/health` (uses `nginx:alpine` + `nginx.conf`). |
| **GitHub Pages** | **Settings → Pages → Build and deployment → Source: Deploy from a branch → `main` / `(root)` → Save**. |

---

## Running Tiny Local ("Bit-Size") Models

Because **Windows 7 32-bit** limits any single process to roughly **2 GB RAM**, local models should be small quantized builds (`0.5B–1.5B`, `Q2_K`/`Q4_K_M`, or `BitNet 1.58-bit`). Use the in-app **Bit Guide** to visualize memory fit in 3D.

```bash
# llama.cpp (Windows / Linux / Android Termux)
llama-server -m qwen2.5-0.5b-instruct-q4_k_m.gguf -c 2048 --host 127.0.0.1 --port 8080

# Ollama (local PC or LAN host)
OLLAMA_ORIGINS=* ollama serve
ollama run qwen2.5:0.5b
```

> **Mixed-Content Note:** When opened over `https://` (Vercel / GitHub Pages), browsers block `http://127.0.0.1` calls. Open your local `index.html` directly from disk when connecting to local inference servers.

---

## Project Structure

```text
.
├── .github/workflows/ci.yml   # Automated CI (syntax, ES5, integrity tests)
├── docs/ARCHITECTURE.md       # System diagram & engineering decisions
├── tests/smoke.test.js        # Zero-dependency automated verification suite
├── index.html                 # Single-file 3D Workspace app (HTML/CSS/ES5 JS)
├── manifest.json              # PWA web app manifest
├── sw.js                      # Offline-first service worker
├── icon.svg                   # Scalable vector app icon
├── vercel.json                # Vercel headers & MIME configuration
├── Dockerfile                 # Minimal nginx:alpine container with /health
├── nginx.conf                 # Production static server & security headers
├── .dockerignore              # Clean Docker build context
├── .editorconfig              # Formatting conventions
├── .gitignore                 # Repository ignore rules
├── CHANGELOG.md               # Semantic version release history
├── CONTRIBUTING.md            # Standards & local verification instructions
├── SECURITY.md                # Client-side security model & reporting
├── LICENSE                    # MIT License
└── README.md                  # Project overview
```

---

## Verification & Testing

Run the automated test suite locally (requires Node.js 16+, zero `npm install`):

```bash
node --check sw.js
node --check tests/smoke.test.js
node tests/smoke.test.js
```

The suite verifies file integrity, `manifest.json` & `vercel.json` schemas, `nginx.conf` brace balance, `Dockerfile` structure, HTML/JS ID consistency, duplicate variable checks, zero external CDN leaks, JS syntax parsing, and strict **ES5 compatibility**.

---

## Documentation

- [Architecture Overview](docs/ARCHITECTURE.md)
- [Changelog](CHANGELOG.md)
- [Contributing Guide](CONTRIBUTING.md)
- [Security Policy](SECURITY.md)

## License

MIT — see [LICENSE](LICENSE).
