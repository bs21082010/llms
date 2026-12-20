# BitBox AI — Universal Lightweight LLM Hub

A **single-file, zero-install** responsive LLM interface designed to run smoothly on:

- **Windows 7 (32-bit)** laptops (low RAM, older browsers)
- **Outdated Android phones** (installable like an `.apk` via PWA)
- **Modern desktops & big screens** (clean wide reading layout)

Everything works directly from **`index.html`** with **zero external CDN, font, or framework dependencies**.

---

## Features

- **3D Workspace (Zero WebGL / Zero External Libraries)** — pure HTML5 2D-canvas 3D perspective engine with a top-bar switcher:
  - **3D** *(default)*: Floating layered chat workspace over an animated 3D grid, starfield, orbiting wireframe BitBox Core (pulses faster while generating), and mouse parallax.
  - **Orbit**: Full-screen interactive 3D scene — drag/touch to orbit 360°, scroll/buttons to zoom, and click glowing orbiting nodes (**OpenRouter**, **Groq**, **Gemini**, **Ollama**, **llama.cpp**, **Bit Lab**, **New Chat**, **Settings**).
  - **2D**: Flat zero-overhead mode (stops the 3D render loop completely for max speed/battery on very old Windows 7 32-bit laptops and outdated phones).
- **Zero-install single HTML file** — double-click `index.html` to run offline (even via `file://`).
- **Legacy-browser safe (ES5 JavaScript + fallback CSS)** — automatic `fetch` streaming with `XMLHttpRequest` fallback for older browsers.
- **Lite Mode** — disables animations/shadows for smooth performance on low-RAM Win7 32-bit laptops and old phones.
- **Multi-Provider "All LLMs" Support**:
  - **Demo Mode** (built-in offline helper — no API key needed)
  - **OpenRouter** (100+ modern & free models: Llama, DeepSeek, Qwen, Gemma, Claude, GPT)
  - **Groq** (ultra-fast free tier)
  - **Google Gemini** (native API)
  - **OpenAI** (GPT models)
  - **Hugging Face Router** (open & quantized models)
  - **Local Ollama** (`http://127.0.0.1:11434`)
  - **Local llama.cpp / BitNet / LM Studio** (`http://127.0.0.1:8080`)
  - **Custom OpenAI-Compatible** endpoints
- **Bit-Size Quantization & RAM Calculator** — interactive tool comparing `1.58-bit`, `2-bit`, `3-bit`, `4-bit`, `5-bit`, `8-bit`, and `16-bit` models across `0.5B`–`70B` parameters against old phone, Windows 7 32-bit (~2 GB per-process limit), and modern PC limits.
- **Chat Management** — multiple saved conversations, search, rename, delete, text/code file attachments (up to 200 KB), Dark/Light theme, Export/Import JSON, and Export Markdown.
- **Privacy First** — API keys stay in your browser (with a toggle for session-only memory vs `localStorage`).

---

## Quick Start

### 1. Windows 7 32-bit / Desktop (Zero Install)
1. Download or clone this repository.
2. Double-click **`index.html`** to open it in your browser.
3. Click **Settings** to connect OpenRouter, Groq, Gemini, OpenAI, or a local model server (or try **Demo Mode** immediately).
4. Optional: turn on **Lite Mode** in Settings if your laptop is low on RAM.

### 2. Android Phone (Install Like an `.apk`)
- **Deploy on Coolify:** Create a new **Public Repository** resource in Coolify pointing to `https://github.com/bs21082010/llms` (branch `main`), set **Build Pack** to **Dockerfile** (port `80`, healthcheck `/health`) — or **Static** (publish directory `/`) — and click **Deploy**.
- **Deploy on Vercel (1-click):** [Deploy `bs21082010/llms` on Vercel](https://vercel.com/new/import?s=https://github.com/bs21082010/llms) — no build command needed; Vercel serves `index.html` automatically with PWA headers from `vercel.json`.
- **Or enable GitHub Pages:** **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`**.
- Open your live URL in Chrome or Firefox on your phone and tap **Menu → Add to Home screen** (or **Install App** in the sidebar) to launch BitBox AI full-screen like a tiny `.apk`.

---

## Running Tiny Local ("Bit-Size") Models

Because Windows 7 32-bit limits a single app to roughly **2 GB RAM**, local models should be small quantized builds (`0.5B–1.5B`, `Q2_K`/`Q4_K_M`, or `BitNet 1.58-bit`).

### llama.cpp (Windows / Linux / Android Termux)
```bash
llama-server -m qwen2.5-0.5b-instruct-q4_k_m.gguf -c 2048 --host 127.0.0.1 --port 8080
```
Then choose **Local llama.cpp / BitNet** in BitBox AI **Settings**.

### Ollama (Same PC or Another PC on Your Wi-Fi)
```bash
OLLAMA_ORIGINS=* ollama serve
ollama run qwen2.5:0.5b
```
Then choose **Local Ollama** in BitBox AI **Settings**.

> **Note:** If you open BitBox AI from an `https://` GitHub Pages URL, browsers block `http://127.0.0.1` calls (mixed content). For local servers, open the local `index.html` file directly from disk.

---

## License

MIT — see [LICENSE](LICENSE).
