import { readdirSync } from "fs";
import { join, extname } from "path";
import sharp from "sharp";
import type { Plugin, ViteDevServer } from "vite";

const IMAGE_EXTS = [".webp", ".jpg", ".jpeg", ".png", ".avif"];
const VIRTUAL_ID = "virtual:project-images";
const RESOLVED_ID = "\0" + VIRTUAL_ID;

function buildImageMap(projectsDir: string): Record<string, string[]> {
  const result: Record<string, string[]> = {};
  try {
    const folders = readdirSync(projectsDir, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name);

    for (const slug of folders) {
      const files = readdirSync(join(projectsDir, slug))
        .filter(
          (f) =>
            IMAGE_EXTS.includes(extname(f).toLowerCase()) &&
            f !== "cover.webp"
        )
        .sort()
        .map((f) => `/images/projects/${slug}/${f}`);
      result[slug] = files;
    }
  } catch {
    // carpeta no existe aún
  }
  return result;
}

// Ancho y alto de cada imagen de public/images, para ponerlos en las <img>
// (el navegador reserva el hueco y la página no salta al cargar)
async function buildSizeMap(imagesDir: string): Promise<Record<string, [number, number]>> {
  const result: Record<string, [number, number]> = {};
  let entries: { parentPath: string; name: string; isFile(): boolean }[] = [];
  try {
    entries = readdirSync(imagesDir, { withFileTypes: true, recursive: true });
  } catch {
    return result;
  }
  await Promise.all(
    entries
      .filter((e) => e.isFile() && IMAGE_EXTS.includes(extname(e.name).toLowerCase()))
      .map(async (e) => {
        const file = join(e.parentPath, e.name);
        try {
          const { width, height } = await sharp(file).metadata();
          if (!width || !height) return;
          const src = "/" + join("images", file.slice(imagesDir.length + 1)).split("\\").join("/");
          result[src] = [width, height];
        } catch {
          // imagen ilegible: se queda sin medidas
        }
      })
  );
  return result;
}

export function projectImagesPlugin(): Plugin {
  const projectsDir = "public/images/projects";
  const imagesDir = "public/images";

  return {
    name: "vite-plugin-project-images",

    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_ID;
    },

    async load(id) {
      if (id !== RESOLVED_ID) return;
      const map = buildImageMap(projectsDir);
      const sizes = await buildSizeMap(imagesDir);
      return `export const projectImages = ${JSON.stringify(map)};\nexport const imageSizes = ${JSON.stringify(sizes)};`;
    },

    configureServer(server: ViteDevServer) {
      server.watcher.add(imagesDir);
      server.watcher.on("all", (_event, file) => {
        if (!file.includes("public/images")) return;
        const mod = server.moduleGraph.getModuleById(RESOLVED_ID);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: "full-reload" });
      });
    },
  };
}
