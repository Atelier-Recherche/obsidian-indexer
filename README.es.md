<div align="center" id="head">


<table>
<tr>
<td><img src="readme-media/logo_obsidian-indexer.png" alt="Obsidian Indexer" width="140" /></td>
<td align="left">
<h1 style="margin:0">Vault Index Search</h1>
<p style="margin:0.25em 0 0"><strong>Índice SQLite FTS4 · CLI Rust · plugin Obsidian</strong><br/>vault-index-search · MD / DOCX / EPUB / PDF</p>
</td>
</tr>
</table>

<a href="https://atelier.atechnologie.fr/" title="l'Atelier – asociación de fabricación de libros y herramientas de investigación"><img src="https://raw.githubusercontent.com/Atelier-Recherche/.github/main/profile/logo.jpg" alt="l'Atelier" width="200" /></a>  
<sub>Desarrollado por <a href="https://atelier.atechnologie.fr/">l'Atelier</a> — fabricación de libros y herramientas de investigación (EHESS)</sub>

<p>
🇫🇷 <a href="README.md">Français</a> ·
🇬🇧 <a href="README.en.md">English</a> ·
🇩🇪 <a href="README.de.md">Deutsch</a> ·
🇪🇸 <a href="README.es.md"><b>Español</b></a>
</p>

<p>
<a href="https://atelier.atechnologie.fr/"><img src="https://img.shields.io/badge/🌐_l'Atelier-atelier.atechnologie.fr-2d5016?style=for-the-badge" alt="Sitio l'Atelier" /></a>
<a href="https://github.com/Atelier-Recherche/obsidian-indexer"><img src="https://img.shields.io/badge/📦_Repositorio-GitHub-181717?style=for-the-badge&logo=github" alt="Repositorio GitHub" /></a>
<a href="https://obsidian.md/plugins?search=BRAT#"><img src="https://img.shields.io/badge/⬇️_Plugin_Obsidian-BRAT-7c3aed?style=for-the-badge&logo=obsidian&logoColor=white" alt="Instalar plugin vía BRAT" /></a>
</p>

</div>

---

## 📸 Vista previa

| Búsqueda | Índice |
| :---: | :---: |
| <img src="readme-media/screen1.jpg" alt="Búsqueda Obsidian Indexer" width="400" /> | <img src="readme-media/screen2.jpg" alt="Índice SQLite" width="400" /> |

---

## 📖 Acerca del proyecto

Cadena de herramientas para indexar un vault Obsidian en una base **SQLite** con búsqueda de texto completo (**FTS4**, compatible con **sql.js** en Obsidian), mediante el plugin **vault-index-search**.

## 🧩 Componentes

| Elemento | Función |
|--------|------|
| **Indexador** (`indexer/`) | CLI Rust: escaneo del vault, extracción MD / DOCX / EPUB / PDF, chunks + hash, escritura de `index.sqlite`. Opción **tray** (vigilancia + área de notificación). |
| **Plugin** (`plugin/`) | Extensión Obsidian: búsqueda FTS en la base SQLite (vía sql.js). |

La base puede sincronizarse con el vault (Syncthing, Drive, git, etc.) para mantener la misma búsqueda en móvil u otro equipo.

Las bases creadas con una versión antigua (**esquema v1**, índice FTS5 solo en Rust) se **migran automáticamente a v2 (FTS4)** en el siguiente paso del indexador, para seguir siendo compatibles con **sql.js** en Obsidian.

---

## ⬇️ Plugin Obsidian (BRAT)

1. 🔌 Instalar **BRAT**: [Obsidian — BRAT](https://obsidian.md/plugins?search=BRAT#)
2. ➕ Añadir este repositorio con *« Add Beta plugin »*:  
   `https://github.com/Atelier-Recherche/obsidian-indexer`

> **ID del plugin**: `vault-index-search` — carpeta destino: `<vault>/.obsidian/plugins/vault-index-search/`

> 💡 Nuestros plugins pueden estar pendientes de validación en el catálogo Obsidian; BRAT permite probarlos ya. Véase también 🌐 [l’Atelier](https://atelier.atechnologie.fr/).

---

## 📋 Requisitos previos

- **Rust** (stable) — [rustup](https://rustup.rs/)
- **Node.js** LTS — para compilar el plugin (`npm`)

Para la extracción **PDF**, el indexador carga **Pdfium** dinámicamente: busca `pdfium.dll` (Windows) **primero en la carpeta del ejecutable**, luego el directorio actual, luego la biblioteca del sistema. Variable opcional **`OBSIDIAN_INDEXER_PDFIUM_DLL`**: ruta completa a la DLL. Sin Pdfium válido, los PDF no se indexan como texto; el resto del vault sí.

---

## 🛠️ Build todo-en-uno (Windows)

En la raíz del repositorio:

```powershell
.\build.ps1
```

Este script:

1. **`cargo fetch`** y luego **`cargo build`** del crate `obsidian-indexer` con la funcionalidad **`tray`** (CLI + `obsidian-indexer-tray`).
2. En **`plugin/`**: **`npm ci`** (si existe `package-lock.json`) y luego **`npm run build`** (esbuild; el WASM de sql.js va **embebido en `main.js`**).

Opciones útiles:

```powershell
.\build.ps1 -SkipPlugin       # solo Rust
.\build.ps1 -SkipRust         # solo plugin
.\build.ps1 -NoTray           # solo CLI (sin binario tray)
.\build.ps1 -DebugBuild       # Rust en debug (sin --release)
```

Por defecto: **release** y feature **tray** activadas.

Los binarios Rust están en **`target/release/`** (desde la raíz del workspace). El plugin entregable es la carpeta **`plugin/`** tras el build: como mínimo **`main.js`**, **`manifest.json`**, **`styles.css`** si existe — **no hace falta ningún `.wasm` aparte**.

Build manual:

```bash
cd indexer && cargo build --release -p obsidian-indexer --features tray
cd ../plugin && npm ci && npm run build
```

---

## 🔌 Instalar el plugin en Obsidian

Copiar la carpeta **`plugin`** (tal cual tras el build) a:

`<vault>/.obsidian/plugins/vault-index-search/`

Activar « Vault Index Search » en las extensiones Obsidian y configurar la ruta a `index.sqlite` si hace falta (véanse los ajustes del plugin).

---

## 🔔 Tray + plugin

- El binario **`obsidian-indexer-tray`** ofrece:
  - arranque/parada rápida mediante el icono del área de notificación ;
  - ventana **Configuración** ;
  - ventana **Balance** (contadores indexados/ignorados/errores por tipo) ;
  - ventana **Logs**.
- Desde sus ajustes, el plugin también puede:
  - lanzar el tray (si el ejecutable está en el `PATH` o hay una ruta explícita) ;
  - pedir un **rebuild forzado** del índice ;
  - mostrar un balance rápido (archivos/chunks/anotaciones PDF).

---

## 🔍 Búsqueda (plugin)

- Búsqueda de texto completo FTS4 (compatible con `sql.js`).
- Consultas entre comillas admitidas para frases (ej. `"charge de ses besoins"`).
- Filtros rápidos por formato: `md`, `pdf`, `epub`, `docx`.
- Navegación al clic:
  - markdown: apertura + selección del término ;
  - PDF: apertura en la página correcta cuando la información está disponible.

---

## ⚠️ Limitaciones conocidas

- Los PDF requieren una biblioteca **Pdfium** disponible (`pdfium.dll` en Windows).
- Algunas anotaciones PDF varían según el productor (Adobe, Zotero, etc.); la extracción actual cubre los campos principales pero aún puede mejorarse.
- El resaltado interno del término en el visor PDF de Obsidian depende de las capacidades de URL/fragmento del visor.

---

## 🗺️ Hoja de ruta

- [ ] **Multilingüe** (UI plugin + tray, mensajes FR/EN, i18n)
- [ ] **Filtros más precisos** (p. ej. solo anotaciones, solo contenido principal, tipos de anotaciones)
- [ ] **Más tipos de archivos indexados** (p. ej. txt, html, csv, odt, pptx…)
- [ ] **Mejora de la interfaz** (plugin + tray) y **pruebas móviles** (rendimiento, UX, compatibilidad)
- [ ] Historial del balance (últimos N pases con tendencias)
- [ ] Diagnóstico « archivo problemático » (logs por documento)
- [ ] Modo « prioridad de recencia » / ponderación configurable de resultados
- [ ] Exportación/importación de configuración (plugin + tray)

---

## 📦 Plugin Obsidian — catálogo

| Elemento | Detalle |
| --- | --- |
| **ID plugin** | `vault-index-search` |
| **Repositorio** | [github.com/Atelier-Recherche/obsidian-indexer](https://github.com/Atelier-Recherche/obsidian-indexer) |
| **Licencia** | MIT — [LICENSE](LICENSE) |
| **Red** | no para el plugin — lee `index.sqlite` en el vault |
| **Archivos fuera del vault** | el CLI indexador accede al vault y puede lanzar el tray; el plugin lee la base SQLite (ruta configurable, a menudo en el vault) |
| **CLI asociado** | binario Rust `obsidian-indexer` (releases separadas, tags `v*`) |
| **Telemetría / actualización auto** | no |
| **Release plugin** | `.\Release-Plugin.ps1` (tags semver sin `v`, ej. `0.1.0`) |

---

## 🧪 Desarrollo y CI

Los workflows de GitHub Actions en **`.github/workflows/`** ejecutan las pruebas Rust y la build del plugin. Consulte esos archivos para los comandos exactos de integración continua.

---

## 🔗 Recursos

| | |
| --- | --- |
| 🌐 **l'Atelier** | [atelier.atechnologie.fr](https://atelier.atechnologie.fr/) |
| 📦 **Repositorio** | [github.com/Atelier-Recherche/obsidian-indexer](https://github.com/Atelier-Recherche/obsidian-indexer) |

---

<div align="center">

<sub><a href="README.md">🇫🇷 Français</a> · <a href="README.en.md">🇬🇧 English</a> · <a href="README.de.md">🇩🇪 Deutsch</a> · 🇪🇸 Español · Obsidian Indexer — <a href="https://atelier.atechnologie.fr/">l'Atelier</a></sub>

</div>
