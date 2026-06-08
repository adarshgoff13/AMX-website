# AMX OS — Website

Landing page and developer showcase for **AMX**, a developer-focused Android reskin.

## What is AMX?

AMX is a clean, bloat-free Android fork built for developers and power users. Key features:
- No pre-installed bloatware
- Glass UI system (macOS-inspired translucency)
- On-device AI core (no cloud dependency)
- Root by default, persistent ADB, full kernel access
- Custom Widget SDK with drag-and-drop studio

## Stack

Vanilla HTML + CSS + JS only. No frameworks, no build step.

- **Fonts**: Plus Jakarta Sans, JetBrains Mono (Google Fonts CDN)
- **Icons**: Phosphor Icons (CDN)
- **CSS**: Custom properties, glassmorphism, CSS Grid + Flexbox
- **JS**: Vanilla ES2020 — no dependencies

## Running Locally

```bash
# Clone the repo
git clone https://github.com/your-user/amx-website.git
cd amx-website

# Open directly in browser
open index.html

# Or serve with any static server
npx serve .
python3 -m http.server 8080
```

Visit `http://localhost:8080`

## Deploying to Vercel

This is a pure static site — zero config needed.

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Or drag the folder into vercel.com/new
```

A `vercel.json` is included with clean URL routing.

## File Structure

```
amx-website/
├── index.html      # Full single-page site
├── style.css       # Design system, themes, components
├── app.js          # All interactivity
├── vercel.json     # Vercel routing config
└── README.md
```

## Sections

| Section | Description |
|---|---|
| Hero | Logo, tagline, CTAs, particle canvas |
| Showcase | CSS phone mockup with screen switcher |
| Docs | 4 doc cards with hover effects |
| Download | Version selector, compat table, progress bar |
| Dev Corner → Simulator | Live glass/animation sliders, dev options toggle |
| Dev Corner → Widget Studio | Add, drag, configure, export widgets as JSON |
| Support | FAQ accordion, community links, bug report form |

## Dev Corner Usage

### Simulator
1. Toggle **Developer Options** to show the DEV badge and fake debug stats
2. Move the **Animation Scale** slider to change transition speed on the phone UI
3. Drag the **Glass Intensity** slider to adjust backdrop-filter blur in real time
4. Toggle **AI Features** to show or hide the AI widget
5. Toggle **Dark Mode** to preview the phone in light mode

### Widget Studio
1. Click any widget template in the sidebar to add it to the canvas
2. Drag widgets to reposition them
3. Click the ⚙️ gear icon to open settings (size, theme)
4. Click **Export JSON** to see the widget config
5. Click **Share** in the modal to copy a mock share URL

## Browser Support

Glassmorphism (`backdrop-filter`) works in:
- Chrome 76+
- Firefox 103+
- Safari 9+

Older browsers fall back to a solid semi-transparent surface.

## License

Apache 2.0