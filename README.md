# Ramos Country — vitrine

Página única de demonstração dos produtos de couro da Ramos Country: correias (cintos) e capas de celular. Sem preços, sem carrinho e sem checkout. O contato é feito pelo WhatsApp.

**Publicação:** GitHub Pages, no domínio próprio `https://www.ramoscountry.com.br/`.

## Stack

- Astro 7.4.13
- Tailwind CSS 4.3.5 (plugin `@tailwindcss/vite`)
- HTML, CSS e JavaScript puro
- Fontes: EB Garamond e Jost (Google Fonts)

## Rodar na sua máquina

```sh
npm install
npm run dev
```

Abre em `http://localhost:4321`.

| Comando | O que faz |
| --- | --- |
| `npm install` | instala as dependências |
| `npm run dev` | sobe o servidor local em `localhost:4321` |
| `npm run build` | gera o site final em `dist/` |
| `npm run preview` | serve o `dist/` localmente |
| `node --test tests/` | roda os testes do site (rode depois do `npm run build`) |

## Estrutura

```text
src/
├── components/     Header, Hero, Collection, Engraving, Covers, DetailBand, Footer e ProductDialog
├── data/
│   ├── products.ts catálogo: nomes, descrições, famílias e imagens
│   └── site.ts     número e links do WhatsApp
├── images/
│   ├── Cintos/     fotos das correias
│   ├── Capas/      fotos das capas
│   └── logo.png    logo já tratada (fundo transparente)
├── layouts/Layout.astro
├── pages/index.astro
└── styles/global.css
public/            favicon, apple-touch-icon e og.jpg
docs/              design-brief.md e audit-report.md
```

## O que editar

- **WhatsApp:** `src/data/site.ts` (`WHATSAPP_NUMBER` e `WHATSAPP_DISPLAY`).
- **Produtos:** `src/data/products.ts`. Cada peça tem `name`, `kind`, `family`, `tag`, `description`, `alt` e `images`. As imagens são importadas no topo do arquivo.
- **Fotos:** coloque os arquivos em `src/images/Cintos/` ou `src/images/Capas/` e importe no `products.ts`.
- **Logo e ícones:** `src/images/logo.png` é a logo já tratada (fundo transparente, 594×297). `public/favicon.png` e `public/apple-touch-icon.png` foram gerados a partir dela.
- **Textos das seções:** dentro de cada componente em `src/components/`.

Não coloque preços, depoimentos, prazos ou garantias sem confirmar com o cliente.

## Publicar no GitHub Pages

O site é publicado a partir do branch **`gh-pages`**. O workflow `.github/workflows/deploy.yml` roda `npm run build` a cada push na `main` e envia o `dist/` para esse branch.

Configuração (uma vez só, no repositório):

1. Abra `https://github.com/NaFerreira/ramos-country/settings/pages`.
2. Em **Source**, escolha **Deploy from a branch**.
3. Branch **`gh-pages`**, pasta **`/ (root)`** → **Save**.
4. Em **Custom domain**, use `www.ramoscountry.com.br` e marque **Enforce HTTPS**.

O endereço fica `https://www.ramoscountry.com.br/`.

Como o site usa domínio próprio, ele é servido na raiz `/`. Por isso o `astro.config.mjs` usa `base: '/'`. O arquivo `public/CNAME` mantém o domínio no branch de publicação a cada deploy.

Para publicar manualmente, sem passar pelo GitHub Actions (por exemplo se o Actions estiver fora do ar):

```sh
npm run build
cd dist
git init -q -b gh-pages
git add -A
git commit -m "Deploy manual"
git push -f https://github.com/NaFerreira/ramos-country.git gh-pages
```

O arquivo `dist/.nojekyll` é obrigatório: sem ele o Jekyll do GitHub Pages ignora a pasta `_astro` e o site fica sem CSS e sem imagens.

O `astro.config.mjs` já define `site` e `base` para o domínio próprio. Se precisar publicar em outro endereço, defina `SITE` e `BASE_PATH` no build (por exemplo, `SITE=https://naferreira.github.io` e `BASE_PATH=/ramos-country/`).

## Pendências de conteúdo

- Confirmar os nomes comerciais (o nome “Correia 3,8 com Placas” é descritivo).
- Confirmar se a costura é manual (hoje o texto diz apenas “costura aparente”).
- Decidir sobre o aviso de demonstração no rodapé.

O relatório da auditoria técnica está em [`docs/audit-report.md`](docs/audit-report.md) e o brief visual em [`docs/design-brief.md`](docs/design-brief.md).

## Imagens

As fotos são do acervo da Ramos Country e foram fornecidas pelo cliente. Não reutilize fora deste projeto.
