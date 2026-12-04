import { imageSizes } from "virtual:project-images";

/** width y height reales de una imagen de public/images, para ponerlos en su <img> */
export function imageSize(src: string | undefined): { width?: number; height?: number } {
  const size = src ? imageSizes[src] : undefined;
  return size ? { width: size[0], height: size[1] } : {};
}
