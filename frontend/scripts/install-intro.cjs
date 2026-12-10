const fs = require("node:fs");
const path = require("node:path");

const distDir = path.resolve(__dirname, "..", "dist");
const landingIndex = path.join(distDir, "landing.html");
const rootIndex = path.join(distDir, "index.html");
const introIndex = path.resolve(__dirname, "..", "mindmate-intro.html");

fs.copyFileSync(rootIndex, landingIndex);
fs.copyFileSync(introIndex, rootIndex);
