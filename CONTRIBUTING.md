# Contributing to BitBox AI

Thank you for contributing! BitBox AI stays intentionally tiny, fast, and compatible with older hardware. Please follow these guidelines when opening a pull request.

## Engineering Standards

1. **Zero external dependencies:** Do not add CDN scripts, web fonts, build steps, or heavy frameworks to `index.html`.
2. **Strict ES5 JavaScript:** Inside `index.html`, use `var`, standard `function` expressions, and `for` loops (no `let`, `const`, arrow functions, optional chaining `?.`, nullish coalescing `??`, or `replaceAll`).
3. **Legacy-safe CSS:** Avoid CSS features that break older Android WebViews or Windows 7 browsers (such as `:has()`, `color-mix()`, `oklch()`, or `backdrop-filter`).
4. **Security first:** Escape all untrusted text before Markdown HTML insertion and restrict anchor URLs to `http://`, `https://`, and `mailto:`.
5. **Respect Lite Mode / 2D Mode:** Any animation loop must pause cleanly when `2D` or `Lite Mode` is active.

## Running Verification Locally

Requires Node.js 16+ (no `npm install` needed):

```bash
node --check sw.js
node --check tests/smoke.test.js
node tests/smoke.test.js
```

All checks must pass before submitting a PR. GitHub Actions CI (`.github/workflows/ci.yml`) runs these automatically on every push and pull request.
