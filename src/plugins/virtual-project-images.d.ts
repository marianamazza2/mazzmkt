declare module "virtual:project-images" {
  export const projectImages: Record<string, string[]>;
  /** Ancho y alto de cada imagen de public/images, por su ruta pública */
  export const imageSizes: Record<string, [number, number]>;
}
