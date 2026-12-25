import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

// Build a small, self-contained preview from the same file as the full cover.
// Changing a project or a screenshot also invalidates its embedded preview.
const previews = {
  name: "portfolio-cover-previews",
  enforce: "pre",
  async transform(code, id) {
    if (!id.split("?")[0].endsWith("/src/portfolio-data.json")) return;
    const projects = JSON.parse(code);
    for (const project of projects) {
      const path = fileURLToPath(new URL("./public" + project.media, import.meta.url));
      this.addWatchFile(path);
      const image = sharp(path, { failOn: "error" });
      const { width, height } = await image.metadata();
      const small = await image.resize({
        width: 320, height: 240, fit: "inside", withoutEnlargement: true,
      }).webp({ quality: 68, effort: 5 }).toBuffer();
      project.preview = "data:image/webp;base64," + small.toString("base64");
      project.width = width;
      project.height = height;
    }
    return { code: JSON.stringify(projects), map: null };
  },
};

export default defineConfig({
  plugins: [previews],
  build: {
    outDir: "dist/client",
  },
  server: {
    host: "0.0.0.0",
    allowedHosts: ["terminal.local"],
  },
});
