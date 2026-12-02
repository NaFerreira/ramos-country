# Ramos Country — vitrine

Página única de demonstração dos produtos de couro da Ramos Country: correias (cintos) e capas de celular. Sem preços, sem carrinho e sem checkout. O contato é feito pelo WhatsApp.

**Publicação:** GitHub Pages, em `https://naferreira.github.io/ramos-country/` (o endereço final depende do nome do repositório).

## Stack

- Astro 7.4.13
- Tailwind CSS 4.3.5 (plugin `@tailwindcss/vite`)
- React 19.3.1 (instalado para a stack; a página ainda não usa ilhas React)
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
│   └── logo.png    logo processada (a original é logo.PNG)
├── layouts/Layout.astro
├── pages/index.astro
└── styles/global.css
public/            favicon, apple-touch-icon e og.jpg
scripts/           prepare-logo.mjs (recorte da logo e geração dos ícones)
docs/              design-brief.md e audit-report.md
```

## O que editar

- **WhatsApp:** `src/data/site.ts` (`WHATSAPP_NUMBER` e `WHATSAPP_DISPLAY`).
- **Produtos:** `src/data/products.ts`. Cada peça tem `name`, `kind`, `family`, `tag`, `description`, `alt` e `images`. As imagens são importadas no topo do arquivo.
- **Fotos:** coloque os arquivos em `src/images/Cintos/` ou `src/images/Capas/` e importe no `products.ts`.
- **Logo e ícones:** `node scripts/prepare-logo.mjs` reprocessa `src/images/logo.PNG` e recria `src/images/logo.png`, `public/favicon.png` e `public/apple-touch-icon.png`.
- **Textos das seções:** dentro de cada componente em `src/components/`.

Não coloque preços, depoimentos, prazos ou garantias sem confirmar com o cliente.

## Publicar no GitHub Pages

1. Crie um repositório **público** em `github.com/NaFerreira` com o nome `ramos-country`. Não marque “Add a README”, `.gitignore` nem licença: o repositório precisa nascer vazio.
2. No terminal, dentro desta pasta:

   ```sh
   git remote add origin https://github.com/NaFerreira/ramos-country.git
   git push -u origin main
   ```

3. No repositório, abra **Settings → Pages** e escolha **GitHub Actions** em “Build and deployment → Source”.
4. Abra a aba **Actions**. Se o primeiro deploy falhou porque o Pages ainda não estava ativo, rode de novo: **Deploy to GitHub Pages → Re-run all jobs**.
5. O endereço fica `https://naferreira.github.io/ramos-country/`. A cada push na `main`, o workflow instala, builda e publica.

O `astro.config.mjs` lê `GITHUB_REPOSITORY` durante o build e configura `site` e `base` sozinho. Para um domínio próprio, defina `SITE` e `BASE_PATH` (por exemplo, `SITE=https://ramoscountry.com.br` e `BASE_PATH=/`) e adicione um `public/CNAME`.

## Pendências de conteúdo

- Confirmar os nomes comerciais (o nome “Correia 3,8 com Placas” é descritivo).
- Confirmar se a costura é manual (hoje o texto diz apenas “costura aparente”).
- Decidir sobre o aviso de demonstração no rodapé.

O relatório da auditoria técnica está em [`docs/audit-report.md`](docs/audit-report.md) e o brief visual em [`docs/design-brief.md`](docs/design-brief.md).

## Imagens

As fotos são do acervo da Ramos Country e foram fornecidas pelo cliente. Não reutilize fora deste projeto.
