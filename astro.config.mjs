// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// O site roda na raiz do domínio próprio (GitHub Pages com CNAME).
// Com domínio próprio, os arquivos ficam em /_astro/... e NÃO em /ramos-country/_astro/...
// O nome do repositório só seria usado como base se o site ficasse em usuario.github.io/repositorio.
const site = process.env.SITE ?? 'https://www.ramoscountry.com.br';
const base = process.env.BASE_PATH ?? '/';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  site,
  base,
  vite: {
    plugins: [tailwindcss()],
  },
});
