// Deja destacada solo la primera [[frase]] de un párrafo y quita las marcas del resto:
// si todo va en negrita, no destaca nada.
export function firstMark(text: string) {
  let seen = false;
  return text.replace(/\[\[(.+?)\]\]/g, (match, inner: string) => {
    if (seen) return inner;
    seen = true;
    return match;
  });
}
