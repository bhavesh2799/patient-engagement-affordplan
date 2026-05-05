# Affordplan Marketing Product — Prototype

A working prototype of the Affordplan marketing flow that connects two views:

- **Swasth dashboard** (`swasth.html`) — what hospitals see. They build patient segments and submit campaign requests.
- **AP Marketing Console** (`ap-console.html`) — what the internal Affordplan team uses to triage requests, push segments to MoEngage, link Campaign IDs, and monitor metrics sync.

A request submitted on Swasth appears in the AP queue in real time; status updates from AP propagate back. Both views share state via the browser's `localStorage` (no backend).

## Files

| File | Purpose |
|---|---|
| `index.html` | Launcher with side-by-side preview, demo flow, seed/reset controls |
| `swasth.html` | Hospital-facing dashboard |
| `ap-console.html` | Internal AP marketing console |
| `mktg-bridge.js` | Shared `localStorage` bridge with status mapping |

## Running locally

It's pure static HTML/JS — open `index.html` in a browser, or serve the folder:

```sh
npx serve .
# or
python -m http.server 8080
```

## Deploy

This is a static site with no build step. Any static host works.

### Netlify (drag-and-drop)
Drop the folder onto [app.netlify.com/drop](https://app.netlify.com/drop).

### Vercel
```sh
npx vercel --yes
```
Auto-detected as a static site. No config needed.

### Cloudflare Pages
Connect the repo at [pages.cloudflare.com](https://pages.cloudflare.com) — leave the build command blank, output directory `/`.

### GitHub Pages
Push to GitHub, then in repo settings → Pages → Source: `main` branch, root folder.

## Demo path

1. Open `index.html`, click **Show side-by-side**.
2. In the left frame (Swasth), click **New Campaign Request** and submit one.
3. Watch the right frame (AP Console) — the request appears with a "live from Swasth" badge.
4. Process it: push the segment, paste any string as the MoEngage ID, mark Live.
5. The left frame's status updates to **Live** automatically.
