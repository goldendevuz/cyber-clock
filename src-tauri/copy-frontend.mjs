// index.html bitta joyda (repo ildizida) saqlanadi - bu shunchaki uni
// Tauri kutadigan alohida frontend-dist papkasiga nusxalaydi, shunda
// src-tauri/, .git/ va h.k. ilova paketiga qo'shilib ketmaydi.
import { mkdirSync, copyFileSync } from "node:fs";

mkdirSync("frontend-dist", { recursive: true });
copyFileSync("../index.html", "frontend-dist/index.html");
