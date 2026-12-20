# Security Policy

## Client-Side Privacy Model

BitBox AI is a **100% static client-side web application** with no backend server, analytics, or telemetry:

- **API keys** entered in Settings are transmitted **only** directly from your browser to the LLM endpoint you choose.
- **Persistent storage** of API keys in `localStorage` is optional and controlled by the **Remember API key** checkbox.
- **Output sanitization:** Model responses are strictly HTML-escaped prior to Markdown rendering to prevent XSS. External links are restricted to `http://`, `https://`, and `mailto:` schemes with `rel="noopener noreferrer"`.
- **HTTP security headers:** `vercel.json` and `nginx.conf` configure `X-Content-Type-Options: nosniff` and `Referrer-Policy: strict-origin-when-cross-origin`.

## Reporting a Vulnerability

If you discover a security vulnerability (for example, an XSS vector in the Markdown renderer or unsafe URL handling), please open a private report via GitHub Security Advisories on this repository instead of posting exploit details publicly.

## Supported Versions

| Version | Supported |
| ------- | --------- |
| `2.x`   | Yes       |
| `1.x`   | Upgrade to `2.x` |
