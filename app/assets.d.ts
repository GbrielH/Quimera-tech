// Imagens importadas pelo código: o Vite devolve o endereço final do arquivo
// (com hash no nome), sempre na mesma pasta do JavaScript publicado.
declare module "*.png" {
  const src: string;
  export default src;
}

declare module "*.webp" {
  const src: string;
  export default src;
}
