<div align="center" id="head">


<table>
<tr>
<td><img src="readme-media/logo_obsidian-indexer.png" alt="Obsidian Indexer" width="140" /></td>
<td align="left">
<h1 style="margin:0">Vault Index Search</h1>
<p style="margin:0.25em 0 0"><strong>SQLite-FTS4-Index · Rust-CLI · Obsidian-Plugin</strong><br/>vault-index-search · MD / DOCX / EPUB / PDF</p>
</td>
</tr>
</table>

<a href="https://atelier.atechnologie.fr/" title="l'Atelier – Verein für Buchherstellung und Forschungswerkzeuge"><img src="https://raw.githubusercontent.com/Atelier-Recherche/.github/main/profile/logo.jpg" alt="l'Atelier" width="200" /></a>  
<sub>Entwickelt von <a href="https://atelier.atechnologie.fr/">l'Atelier</a> — Buchherstellung und Forschungswerkzeuge (EHESS)</sub>

<p>
🇫🇷 <a href="README.md">Français</a> ·
🇬🇧 <a href="README.en.md">English</a> ·
🇩🇪 <a href="README.de.md"><b>Deutsch</b></a> ·
🇪🇸 <a href="README.es.md">Español</a>
</p>

<p>
<a href="https://atelier.atechnologie.fr/"><img src="https://img.shields.io/badge/🌐_l'Atelier-atelier.atechnologie.fr-2d5016?style=for-the-badge" alt="Website l'Atelier" /></a>
<a href="https://github.com/Atelier-Recherche/obsidian-indexer"><img src="https://img.shields.io/badge/📦_Repository-GitHub-181717?style=for-the-badge&logo=github" alt="GitHub-Repository" /></a>
<a href="https://obsidian.md/plugins?search=BRAT#"><img src="https://img.shields.io/badge/⬇️_Obsidian_Plugin-BRAT-7c3aed?style=for-the-badge&logo=obsidian&logoColor=white" alt="Plugin über BRAT installieren" /></a>
</p>

</div>

---

## 📸 Vorschau

| Suche | Index |
| :---: | :---: |
| <img src="readme-media/screen1.jpg" alt="Obsidian-Indexer-Suche" width="400" /> | <img src="readme-media/screen2.jpg" alt="SQLite-Index" width="400" /> |

---

## 📖 Über das Projekt

Werkzeugkette zum Indexieren eines Obsidian-Vaults in einer **SQLite**-Datenbank mit Volltextsuche (**FTS4**, kompatibel mit **sql.js** in Obsidian), über das Plugin **vault-index-search**.

## 🧩 Komponenten

| Element | Rolle |
|--------|------|
| **Indexer** (`indexer/`) | Rust-CLI: Vault-Scan, Extraktion MD / DOCX / EPUB / PDF, Chunks + Hash, schreibt `index.sqlite`. Option **Tray** (Überwachung + Infobereich). |
| **Plugin** (`plugin/`) | Obsidian-Erweiterung: FTS-Suche in der SQLite-Datenbank (via sql.js). |

Die Datenbank kann mit dem Vault synchronisiert werden (Syncthing, Drive, git usw.), um dieselbe Suche auf dem Handy oder einem anderen Rechner zu behalten.

Datenbanken aus einer älteren Version (**Schema v1**, FTS5-Index nur auf Rust-Seite) werden beim nächsten Indexerlauf **automatisch auf v2 (FTS4) migriert**, um mit **sql.js** in Obsidian kompatibel zu bleiben.

---

## ⬇️ Obsidian-Plugin (BRAT)

1. 🔌 **BRAT** installieren: [Obsidian — BRAT](https://obsidian.md/plugins?search=BRAT#)
2. ➕ Dieses Repository mit *« Add Beta plugin »* hinzufügen:  
   `https://github.com/Atelier-Recherche/obsidian-indexer`

> **Plugin-ID**: `vault-index-search` — Zielordner: `<vault>/.obsidian/plugins/vault-index-search/`

> 💡 Unsere Plugins können auf Katalogfreigabe warten; BRAT ermöglicht Tests schon jetzt. Siehe auch 🌐 [l’Atelier](https://atelier.atechnologie.fr/).

---

## 📋 Voraussetzungen

- **Rust** (stable) — [rustup](https://rustup.rs/)
- **Node.js** LTS — zum Bauen des Plugins (`npm`)

Für die **PDF**-Extraktion lädt der Indexer **Pdfium** dynamisch: er sucht `pdfium.dll` (Windows) **zuerst im Ordner der EXE**, dann im aktuellen Verzeichnis, dann in der Systembibliothek. Optionale Variable **`OBSIDIAN_INDEXER_PDFIUM_DLL`**: voller Pfad zur DLL. Ohne gültiges Pdfium werden PDFs nicht textuell indexiert; der Rest des Vaults schon.

---

## 🛠️ All-in-one-Build (Windows)

Im Repository-Stamm:

```powershell
.\build.ps1
```

Dieses Skript:

1. **`cargo fetch`**, dann **`cargo build`** des Crates `obsidian-indexer` mit Feature **`tray`** (CLI + `obsidian-indexer-tray`).
2. In **`plugin/`**: **`npm ci`** (falls `package-lock.json` existiert), dann **`npm run build`** (esbuild; sql.js-WASM ist **in `main.js` eingebettet**).

Nützliche Optionen:

```powershell
.\build.ps1 -SkipPlugin       # nur Rust
.\build.ps1 -SkipRust         # nur Plugin
.\build.ps1 -NoTray           # nur CLI (ohne Tray-Binary)
.\build.ps1 -DebugBuild       # Rust Debug (ohne --release)
```

Standard: **release** und Feature **tray** aktiv.

Rust-Binaries liegen unter **`target/release/`** (vom Workspace-Stamm). Das lieferbare Plugin ist der Ordner **`plugin/`** nach dem Build: mindestens **`main.js`**, **`manifest.json`**, **`styles.css`** falls vorhanden — **keine separate `.wasm`-Datei** nötig.

Manueller Build:

```bash
cd indexer && cargo build --release -p obsidian-indexer --features tray
cd ../plugin && npm ci && npm run build
```

---

## 🔌 Plugin in Obsidian installieren

Den Ordner **`plugin`** (nach dem Build unverändert) nach

`<vault>/.obsidian/plugins/vault-index-search/`

kopieren. „Vault Index Search“ in den Obsidian-Erweiterungen aktivieren und bei Bedarf den Pfad zu `index.sqlite` setzen (siehe Plugin-Einstellungen).

---

## 🔔 Tray + Plugin

- Das Binary **`obsidian-indexer-tray`** bietet:
  - schnelles Starten/Stoppen über das Infobereich-Symbol ;
  - Fenster **Konfiguration** ;
  - Fenster **Bilanz** (indexiert/übersprungen/Fehler nach Typ) ;
  - Fenster **Logs**.
- Das Plugin kann in den Einstellungen außerdem:
  - den Tray starten (wenn die EXE im `PATH` oder ein expliziter Pfad gesetzt ist) ;
  - einen **erzwungenen Rebuild** des Index anfordern ;
  - eine Kurzbilanz anzeigen (Dateien/Chunks/PDF-Annotationen).

---

## 🔍 Suche (Plugin)

- FTS4-Volltextsuche (`sql.js`-kompatibel).
- Abfragen in Anführungszeichen für Phrasen (z. B. `"charge de ses besoins"`).
- Schnellfilter nach Format: `md`, `pdf`, `epub`, `docx`.
- Navigation per Klick:
  - Markdown: öffnen + Begriff markieren ;
  - PDF: Öffnen auf der richtigen Seite, wenn verfügbar.

---

## ⚠️ Bekannte Einschränkungen

- PDFs brauchen eine verfügbare **Pdfium**-Bibliothek (`pdfium.dll` unter Windows).
- Manche PDF-Annotationen variieren je nach Erzeuger (Adobe, Zotero usw.); die aktuelle Extraktion deckt die Hauptfelder ab, kann aber noch verbessert werden.
- Die Hervorhebung im Obsidian-PDF-Viewer hängt von URL-/Fragment-Fähigkeiten ab.

---

## 🗺️ Roadmap

- [ ] **Mehrsprachig** (Plugin- + Tray-UI, FR/EN-Meldungen, i18n)
- [ ] **Feinere Filter** (z. B. nur Annotationen, nur Hauptinhalt, Annotationstypen)
- [ ] **Weitere indexierte Dateitypen** (z. B. txt, html, csv, odt, pptx…)
- [ ] **UI-Verbesserungen** (Plugin + Tray) und **Mobile-Tests** (Leistung, UX, Kompatibilität)
- [ ] Bilanz-Historie (letzte N Läufe mit Trends)
- [ ] Diagnose „problematische Datei“ (logs pro Dokument)
- [ ] Modus „Recency-Priorität“ / konfigurierbare Ergebnisgewichtung
- [ ] Konfigurations-Export/Import (Plugin + Tray)

---

## 📦 Obsidian-Plugin — Katalog

| Element | Detail |
| --- | --- |
| **Plugin-ID** | `vault-index-search` |
| **Repository** | [github.com/Atelier-Recherche/obsidian-indexer](https://github.com/Atelier-Recherche/obsidian-indexer) |
| **Lizenz** | MIT — [LICENSE](LICENSE) |
| **Netzwerk** | nein für das Plugin — liest `index.sqlite` im Vault |
| **Dateien außerhalb des Vaults** | die Indexer-CLI greift auf den Vault zu und kann den Tray starten; das Plugin liest die SQLite-DB (konfigurierbarer Pfad, oft im Vault) |
| **Zugehörige CLI** | Rust-Binary `obsidian-indexer` (eigene Releases, Tags `v*`) |
| **Telemetrie / Auto-Update** | nein |
| **Plugin-Release** | `.\Release-Plugin.ps1` (Semver-Tags ohne `v`, z. B. `0.1.0`) |

---

## 🧪 Entwicklung und CI

GitHub-Actions-Workflows unter **`.github/workflows/`** führen Rust-Tests und den Plugin-Build aus. Dort stehen die genauen CI-Befehle.

---

## 🔗 Ressourcen

| | |
| --- | --- |
| 🌐 **l'Atelier** | [atelier.atechnologie.fr](https://atelier.atechnologie.fr/) |
| 📦 **Repository** | [github.com/Atelier-Recherche/obsidian-indexer](https://github.com/Atelier-Recherche/obsidian-indexer) |

---

<div align="center">

<sub><a href="README.md">🇫🇷 Français</a> · <a href="README.en.md">🇬🇧 English</a> · 🇩🇪 Deutsch · <a href="README.es.md">🇪🇸 Español</a> · Obsidian Indexer — <a href="https://atelier.atechnologie.fr/">l'Atelier</a></sub>

</div>
