// Same-origin loader. Stockfish itself is an unmodified lite single-threaded WASM build.
// The UCI interface is the same one used by the desktop program.
const ENGINE_BASE = "https://cdn.jsdelivr.net/npm/stockfish@19.0.1/bin/";
var Module = Module || {};
Module.locateFile = (file) => ENGINE_BASE + file;
importScripts(ENGINE_BASE + "stockfish-19-lite-single.js");
