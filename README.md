# Fitbit Air — Apple-style Product Site

A single-page, Apple-inspired marketing website for a fictional product, **Fitbit Air**.
Built with plain HTML, CSS, and JavaScript — no build step, no dependencies.

## What's inside

| File | Purpose |
|------|---------|
| `index.html` | Page structure and content |
| `styles.css` | All styling, layout, and animations |
| `script.js` | Scroll reveals, count-up stats, battery fill, color picker |
| `assets/` | Folder for images (currently uses pure-CSS graphics) |

## Features

- Sticky frosted-glass navigation bar (Apple style)
- Animated CSS device mockup in the hero
- Scroll-triggered fade-in animations
- Count-up number animations for stats
- Interactive color/finish picker
- Animated battery-charge bar
- Fully responsive (desktop, tablet, mobile)
- Respects `prefers-reduced-motion` for accessibility

## How to view it

Just open `index.html` in any web browser — double-click the file, or:

```bash
# Optional: run a tiny local server
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Publishing for free with GitHub Pages

1. Go to the repository on GitHub → **Settings** → **Pages**.
2. Under **Source**, choose **Deploy from a branch**.
3. Pick the `main` branch and the `/ (root)` folder, then **Save**.
4. After a minute, your site is live at `https://<your-username>.github.io/appledupe-website/`.

---

*Fitbit Air is a fictional product made as a design demo. Not affiliated with Fitbit, Google, or Apple.*
