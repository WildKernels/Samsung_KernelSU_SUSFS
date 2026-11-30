import { mkdir, writeFile } from "node:fs/promises";
import { materialShapeNames, materialShape, polygonToPath, toSvgPathData } from "@kyralabs/m3e-shapes";

const columns = 5;
const cellW = 240;
const cellH = 220;
const rows = Math.ceil(materialShapeNames.length / columns);
const width = columns * cellW;
const height = rows * cellH;
const esc = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const label = (name) => name.replace(/([a-z])([A-Z])/g, "$1 $2").replace("Cookie ", "Cookie ").replace("Clover ", "Clover ");
const shapes = materialShapeNames.map((name, i) => {
  const x = (i % columns) * cellW;
  const y = Math.floor(i / columns) * cellH;
  const path = toSvgPathData(polygonToPath(materialShape(name)));
  const title = label(name);
  return `<g transform="translate(${x + 36} ${y + 22})">
    <path d="${path}" transform="scale(168 154)" fill="#fff" stroke="#111" stroke-width="2.6" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>
    <text x="84" y="91" text-anchor="middle" dominant-baseline="middle" font-family="Arial, Helvetica, sans-serif" font-size="13" font-weight="700" fill="#111">${esc(title)}</text>
  </g>`;
}).join("\n");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
<title>35 official Material 3 Expressive shapes</title>
<desc>All 35 MaterialShapes silhouettes generated from the AndroidX Compose Material3 definitions using the AndroidX graphics-shapes port. Each shape is labeled inside its own contour. Monochrome black and white.</desc>
<rect width="100%" height="100%" fill="#f3f3f3"/>
${shapes}
</svg>\n`;
await mkdir("assets", { recursive: true });
await writeFile("assets/material-shapes.svg", svg);
