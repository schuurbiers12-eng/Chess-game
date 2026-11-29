# Queen Nyx — GitHub Pages browser edition

This folder is a browser adaptation based on the supplied `Queen_Nyx_Minimal_Fix_v22(1).py` source.

## Publish on GitHub Pages
1. Create a GitHub repository (for example `queen-nyx`).
2. Upload **index.html**, **style.css**, **app.js**, and **README.md** to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then Save.
6. Wait for GitHub Pages to publish. The site URL will appear on the Pages settings screen.

## Important fidelity notes
The original app is a Python/Tkinter desktop application. Browsers cannot execute Tkinter, `python-chess`, local Stockfish binaries, Windows sound APIs, or the original desktop canvas directly. This edition recreates the warm parchment/green visual theme, responsive chessboard, click/drag piece movement, board flip, themes, move list, coach lesson text, basic profile persistence, and simple browser opponent behavior.

This is **not yet a 1:1 port** of every original feature. The GPT/Coach/Black Queen logic, original animated character drawings, original sound system, complete achievements/profile systems, move-quality analysis, Stockfish strength levels, timers, and online multiplayer still require dedicated browser implementations and/or backend services. The opponent in this starter is a lightweight random/capture-biased browser opponent and is not Stockfish. Chess rules are provided by chess.js loaded from a CDN, so the first load requires internet access.

Each visitor's profile is stored locally in that visitor's own browser using `localStorage`; no shared accounts or server-side saving are configured.
