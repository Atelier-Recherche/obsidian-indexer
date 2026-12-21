<div align="center" id="head">


<table>
<tr>
<td><img src="readme-media/logo_obsidian-indexer.png" alt="Obsidian Indexer" width="140" /></td>
<td align="left">
<h1 style="margin:0">Vault Index Search</h1>
<p style="margin:0.25em 0 0"><strong>SQLite FTS4 index · Rust CLI · Obsidian plugin</strong><br/>vault-index-search · MD / DOCX / EPUB / PDF</p>
</td>
</tr>
</table>

<a href="https://atelier.atechnologie.fr/" title="l'Atelier – book fabrication and research tools association"><img src="https://raw.githubusercontent.com/Atelier-Recherche/.github/main/profile/logo.jpg" alt="l'Atelier" width="200" /></a>  
<sub>Developed by <a href="https://atelier.atechnologie.fr/">l'Atelier</a> — book fabrication and research tools (EHESS)</sub>

<p>
🇫🇷 <a href="README.md">Français</a> ·
🇬🇧 <a href="README.en.md"><b>English</b></a> ·
🇩🇪 <a href="README.de.md">Deutsch</a> ·
🇪🇸 <a href="README.es.md">Español</a>
</p>

<p>
<a href="https://atelier.atechnologie.fr/"><img src="https://img.shields.io/badge/🌐_l'Atelier-atelier.atechnologie.fr-2d5016?style=for-the-badge" alt="l'Atelier website" /></a>
<a href="https://github.com/Atelier-Recherche/obsidian-indexer"><img src="https://img.shields.io/badge/📦_Repository-GitHub-181717?style=for-the-badge&logo=github" alt="GitHub repository" /></a>
<a href="https://obsidian.md/plugins?search=BRAT#"><img src="https://img.shields.io/badge/⬇️_Obsidian_Plugin-BRAT-7c3aed?style=for-the-badge&logo=obsidian&logoColor=white" alt="Install plugin via BRAT" /></a>
</p>

</div>

---

## 📸 Preview

| Search | Index |
| :---: | :---: |
| <img src="readme-media/screen1.jpg" alt="Obsidian Indexer search" width="400" /> | <img src="readme-media/screen2.jpg" alt="SQLite index" width="400" /> |

---

## 📖 About

Tooling to index an Obsidian vault into a **SQLite** database with full-text search (**FTS4**, compatible with **sql.js** in Obsidian), via the **vault-index-search** plugin.

## 🧩 Components

| Item | Role |
|--------|------|
| **Indexer** (`indexer/`) | Rust CLI: vault scan, MD / DOCX / EPUB / PDF extraction, chunks + hash, writes `index.sqlite`. Optional **tray** (watch + notification area). |
| **Plugin** (`plugin/`) | Obsidian extension: FTS search in the SQLite database (via sql.js). |

The database can be synced with the vault (Syncthing, Drive, git, etc.) to keep the same search on mobile or another machine.

Databases created with an older version (**schema v1**, FTS5 index on the Rust side only) are **automatically migrated to v2 (FTS4)** on the next indexer run, to stay compatible with **sql.js** in Obsidian.

---

## ⬇️ Obsidian plugin (BRAT)

1. 🔌 Install **BRAT**: [Obsidian — BRAT](https://obsidian.md/plugins?search=BRAT#)
2. ➕ Add this repository with *« Add Beta plugin »*:  
   `https://github.com/Atelier-Recherche/obsidian-indexer`

> **Plugin ID**: `vault-index-search` — target folder: `<vault>/.obsidian/plugins/vault-index-search/`

> 💡 Our plugins may be pending Obsidian catalogue approval; BRAT lets you try them now. See also 🌐 [l’Atelier](https://atelier.atechnologie.fr/).

---

## 📋 Prerequisites

- **Rust** (stable) — [rustup](https://rustup.rs/)
- **Node.js** LTS — to build the plugin (`npm`)

For **PDF** extraction, the indexer loads **Pdfium** dynamically: it looks for `pdfium.dll` (Windows) **first in the executable folder**, then the current directory, then the system library. Optional variable **`OBSIDIAN_INDEXER_PDFIUM_DLL`**: full path to the DLL. Without a valid Pdfium, PDFs are not indexed as text; the rest of the vault still is.

---

## 🛠️ All-in-one build (Windows)

At the repository root:

```powershell
.\build.ps1
```

This script:

1. **`cargo fetch`** then **`cargo build`** of the `obsidian-indexer` crate with the **`tray`** feature (CLI + `obsidian-indexer-tray`).
2. In **`plugin/`**: **`npm ci`** (if `package-lock.json` exists) then **`npm run build`** (esbuild; sql.js WASM is **embedded in `main.js`**).

Useful options:

```powershell
.\build.ps1 -SkipPlugin       # Rust only
.\build.ps1 -SkipRust         # plugin only
.\build.ps1 -NoTray           # CLI only (no tray binary)
.\build.ps1 -DebugBuild       # Rust debug (no --release)
```

Default: **release** and **tray** feature enabled.

Rust binaries are in **`target/release/`** (from the workspace root). The shippable plugin is the **`plugin/`** folder after build: at least **`main.js`**, **`manifest.json`**, **`styles.css`** if present — **no separate `.wasm` file** is required.

Manual build:

```bash
cd indexer && cargo build --release -p obsidian-indexer --features tray
cd ../plugin && npm ci && npm run build
```

---

## 🔌 Install the plugin in Obsidian

Copy the **`plugin`** folder (as built) to:

`<vault>/.obsidian/plugins/vault-index-search/`

Enable “Vault Index Search” in Obsidian plugins and set the path to `index.sqlite` if needed (see plugin settings).

---

## 🔔 Tray + plugin

- The **`obsidian-indexer-tray`** binary provides:
  - quick start/stop via notification-area icon ;
  - **Configuration** window ;
  - **Summary** window (indexed/skipped/error counts by type) ;
  - **Logs** window.
- From its settings, the plugin can also:
  - launch the tray (if the executable is on `PATH` or an explicit path is set) ;
  - request a **forced rebuild** of the index ;
  - show a quick summary (files/chunks/PDF annotations).

---

## 🔍 Search (plugin)

- FTS4 full-text search (`sql.js`-compatible).
- Quoted queries supported for phrases (e.g. `"charge de ses besoins"`).
- Quick filters by format: `md`, `pdf`, `epub`, `docx`.
- Click navigation:
  - markdown: open + select the term ;
  - PDF: open at the right page when available.

---

## ⚠️ Known limitations

- PDFs need a available **Pdfium** library (`pdfium.dll` on Windows).
- Some PDF annotations vary by producer (Adobe, Zotero, etc.); current extraction covers the main fields but can still improve.
- In-viewer term highlighting in Obsidian’s PDF viewer depends on URL/fragment capabilities.

---

## 🗺️ Roadmap

- [ ] **Multilingual** (plugin + tray UI, FR/EN messages, i18n)
- [ ] **Finer filters** (e.g. annotations only, main content only, annotation types)
- [ ] **More indexed file types** (e.g. txt, html, csv, odt, pptx…)
- [ ] **UI improvements** (plugin + tray) and **mobile tests** (performance, UX, compatibility)
- [ ] Summary history (last N runs with trends)
- [ ] “Problematic file” diagnostics (per-document logs)
- [ ] “Recency priority” mode / configurable result weighting
- [ ] Configuration export/import (plugin + tray)

---

## 📦 Obsidian plugin — catalogue

| Item | Detail |
| --- | --- |
| **Plugin ID** | `vault-index-search` |
| **Repository** | [github.com/Atelier-Recherche/obsidian-indexer](https://github.com/Atelier-Recherche/obsidian-indexer) |
| **Licence** | MIT — [LICENSE](LICENSE) |
| **Network** | no for the plugin — reads `index.sqlite` in the vault |
| **Files outside vault** | the indexer CLI accesses the vault and may launch the tray; the plugin reads the SQLite DB (configurable path, often in the vault) |
| **Associated CLI** | Rust binary `obsidian-indexer` (separate releases, `v*` tags) |
| **Telemetry / auto-update** | no |
| **Plugin release** | `.\Release-Plugin.ps1` (semver tags without `v`, e.g. `0.1.0`) |

---

## 🧪 Development and CI

GitHub Actions workflows in **`.github/workflows/`** run Rust tests and the plugin build. See those files for the exact CI commands.

---

## 🔗 Resources

| | |
| --- | --- |
| 🌐 **l'Atelier** | [atelier.atechnologie.fr](https://atelier.atechnologie.fr/) |
| 📦 **Repository** | [github.com/Atelier-Recherche/obsidian-indexer](https://github.com/Atelier-Recherche/obsidian-indexer) |

---

<div align="center">

<sub><a href="README.md">🇫🇷 Français</a> · 🇬🇧 English · <a href="README.de.md">🇩🇪 Deutsch</a> · <a href="README.es.md">🇪🇸 Español</a> · Obsidian Indexer — <a href="https://atelier.atechnologie.fr/">l'Atelier</a></sub>

</div>
