# ALEX.EXE — MS-DOS Terminal Portfolio

```
  ██████╗ ███████╗██╗   ██╗    ██████╗  ██████╗ ██████╗ ████████╗███████╗ ██████╗ ██╗     ██╗ ██████╗
  ██╔══██╗██╔════╝██║   ██║    ██╔══██╗██╔═══██╗██╔══██╗╚══██╔══╝██╔════╝██╔═══██╗██║     ██║██╔═══██╗
  ██║  ██║█████╗  ██║   ██║    ██████╔╝██║   ██║██████╔╝   ██║   █████╗  ██║   ██║██║     ██║██║   ██║
  ██║  ██║██╔══╝  ╚██╗ ██╔╝    ██╔═══╝ ██║   ██║██╔══██╗   ██║   ██╔══╝  ██║   ██║██║     ██║██║   ██║
  ██████╔╝███████╗ ╚████╔╝     ██║     ╚██████╔╝██║  ██║   ██║   ██║     ╚██████╔╝███████╗██║╚██████╔╝
  ╚═════╝ ╚══════╝  ╚═══╝      ╚═╝      ╚═════╝ ╚═╝  ╚═╝   ╚═╝   ╚═╝      ╚═════╝ ╚══════╝╚═╝ ╚═════╝
```

> A single-file personal portfolio website styled as a classic **MS-DOS 6.22 terminal** — complete with CRT scanlines, phosphor-green text, amber accents, and a fully interactive command-line interface.

---

## 📁 Project Structure

```
portfolio/
├── index.html      ← Entire application (HTML + CSS + JS in one file)
└── README.md       ← You are here
```

---

## 🚀 Getting Started

No build tools. No dependencies. No npm install.

**Option 1 — Open directly in browser:**

```
Double-click index.html
```

**Option 2 — Serve locally (recommended for full feature support):**

```bash
# Python 3
python -m http.server 8080

# Node.js (npx)
npx serve .

# Then open: http://localhost:8080
```

---

## 🖥️ Features

| Feature                   | Description                                                                          |
| ------------------------- | ------------------------------------------------------------------------------------ |
| **CRT Visual Effect**     | Scanline overlay + radial vignette mimics a real phosphor monitor                    |
| **Boot Sequence**         | ASCII art header + MS-DOS version strings on load                                    |
| **Auto-Typing Animation** | Commands and output type out character-by-character with randomised keystroke timing |
| **Blinking Cursor**       | Green block cursor `█` always anchored at the end of output                          |
| **Live Clock**            | Real-time clock ticking in the top status bar                                        |
| **Interactive Input**     | Type your own commands at the bottom prompt after the boot sequence finishes         |
| **Auto-Scroll**           | Terminal auto-scrolls to the latest output line                                      |
| **Mobile Responsive**     | Font sizes and padding scale down gracefully on small screens                        |

---

## ⌨️ Available Commands

Once the boot sequence completes, type any of these into the input bar and press **Enter**:

```
C:\> whoami
```

Displays the developer identity card — name, role, status, and bio.

```
C:\> dir C:\Skills
```

Lists all technical skills in a DOS-style directory format, categorised into Frontend, Backend, Database, and Tools.

```
C:\> run projects.exe
```

Renders a formatted table of portfolio projects with descriptions and tech stacks.

```
C:\> contact --info
```

Shows email, GitHub, LinkedIn, and Twitter/X contact details with clickable links.

```
C:\> help
```

Prints the full list of available commands.

```
C:\> clear
```

Clears the terminal screen (alias: `cls`).

---

## 🎨 Design System

| Token         | Value                             | Usage                                   |
| ------------- | --------------------------------- | --------------------------------------- |
| `--green`     | `#00FF41`                         | Primary text, cursor, active elements   |
| `--green-dim` | `#00AA2A`                         | Dim output, dividers, scrollbar         |
| `--amber`     | `#FFB000`                         | Commands typed by user, headings, links |
| `--bg`        | `#000000`                         | Full background                         |
| Font          | `Courier New, Courier, monospace` | All text                                |

---

## ✏️ Customisation Guide

All personal content is stored in clearly marked JavaScript constants near the top of the `<script>` block in `index.html`.

### 1. Change your name & bio

Find the `SEQUENCE` array, locate the `whoami` entry, and edit the output lines:

```js
{ type: 'normal', text: '  NAME       : Your Name Here' },
{ type: 'normal', text: '  ROLE       : Your Role Here' },
```

### 2. Update your skills

Edit the `dir C:\Skills` entry's output lines — each line is plain text, so just replace the skill names.

### 3. Change your projects

Find the `PROJECTS` array:

```js
const PROJECTS = [
  {
    name: "Your Project Name",
    desc: "A short description of what it does.",
    tech: "React · Node.js · PostgreSQL",
  },
  // ... add more
];
```

### 4. Update contact links

In the `contact --info` output block, update the `href` values and display text:

```js
{ type: 'normal', text: '  EMAIL      : you@yourdomain.com' },
{ type: 'normal', text: '  GITHUB     : <a href="https://github.com/yourusername" ...>' },
```

### 5. Change the colour theme (e.g. amber instead of green)

Edit the CSS variables at the top of the `<style>` block:

```css
:root {
  --green: #ffb000; /* swap to amber */
  --green-dim: #a07000;
  --amber: #ffffff; /* swap accent to white */
}
```

---

## 🛠️ Technical Notes

- **Zero dependencies** — pure HTML, CSS, and vanilla JavaScript.
- **Single file** — everything lives in `index.html` between `<style>` and `<script>` tags.
- **DOM insertion** — output lines are appended via `insertBefore(el, cursor)` to keep the blinking cursor always at the bottom of the live content.
- **Async/await typing engine** — each command runs through an `async runSequence()` loop; `isAnimating` flag prevents input collisions during playback.
- **CRT effect** — achieved entirely with CSS `repeating-linear-gradient` (scanlines) and `radial-gradient` (vignette) pseudo-elements; no canvas or WebGL.

---

## 📄 License

MIT — free to use, modify, and deploy as your own portfolio. Attribution appreciated but not required.

---

_Built with ♥ and way too much nostalgia for a 640K RAM limit._
