import { copyFileSync, mkdirSync } from "node:fs";

mkdirSync("dist", { recursive: true });
copyFileSync("plugin/main.js", "dist/main.js");
copyFileSync("plugin/styles.css", "dist/styles.css");
copyFileSync("plugin/manifest.json", "dist/manifest.json");
