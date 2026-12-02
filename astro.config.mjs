// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';

// GitHub Pages publica o projeto em https://<usuario>.github.io/<repositorio>/.
// O workflow passa esses dados pelas variáveis que o GitHub já define no build.
// Para um domínio próprio, defina SITE e BASE_PATH no ambiente do build.
const repository = process.env.GITHUB_REPOSITORY ?? '';
const [owner = 'naferreira', repo = 'ramos-country'] = repository.split('/');
const isUserSite = repo.endsWith('.github.io');
const base =
  process.env.BASE_PATH ?? (process.env.GITHUB_ACTIONS && !isUserSite ? `/${repo}` : '/');
const site = process.env.SITE ?? `https://${owner.toLowerCase()}.github.io`;

// https://astro.build/config
export default defineConfig({
  site,
  base,
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
