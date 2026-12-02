# Auditoria técnica e crítica de UX — Ramos Country

**Data:** 01/12/2026
**Escopo:** página única (`/`), implementação Astro 7.4.13 + Tailwind 4.3.5 + React 19.3.1.
**Método:** detector do Impeccable (arquivos e página renderizada), `perf.mjs` em 1440×900 e 390×844 (3 cargas), capturas de tela full-page nos dois tamanhos, teste de interação via Chrome DevTools Protocol (abrir modal, trocar foto, fechar, filtrar), inspeção de código e do `dist/`.

Nada neste relatório foi corrigido. As correções ficam para depois da sua escolha.

---

## Veredito de integridade da implementação

**Passa.** A página é específica deste produto: as 24 fotos reais, a logo real e o WhatsApp real sustentam a vitrine. Não há preço, carrinho, depoimento, prêmio ou número inventado. O sistema visual (papel quente, Garamond, ocre, faixa escura) é coerente do topo ao rodapé e as imagens saem otimizadas pelo Astro.

O detector apontou 4 avisos. Dois são reais e repetidos (dois “kickers” acima de títulos). Um é falso positivo em relação ao brief: a paleta creme foi escolhida e aprovada antes do código, não é hábito de categoria. O quarto é o `<img src="">` do modal.

---

## Placar

| # | Dimensão | Nota | Achado principal |
|---|----------|------|------------------|
| 1 | Acessibilidade | 3 | Miniaturas do modal sem nome acessível |
| 2 | Performance | 3 | Logo de 147,6 KB e build de 33 MB com originais |
| 3 | Theming | 3 | Tokens completos; poucos valores soltos |
| 4 | Responsivo | 3 | Sem overflow; barra fixa sem safe-area |
| 5 | Integridade | 3 | Sistema coerente; 2 kickers, 1 `src` vazio e 3 itens do brief fora |
| **Total** | | **15/20** | **Good — corrigir as dimensões fracas** |

Faixas: 18–20 Excelente · 14–17 Bom · 10–13 Aceitável · 6–9 Fraco · 0–5 Crítico.

**Contagem:** 0 P0 · 1 P1 · 6 P2 · 4 P3 · **11 no total**.

---

## Resumo executivo

- **Acessibilidade:** toda a página passa AA em contraste (medido: `muted` 5,5:1, `inv-muted` 5,55:1, `accent` no fundo 4,64:1, branco no ocre 5,3:1). O furo é o nome dos botões de miniatura do modal: hoje o leitor de tela anuncia “botão” e nada mais.
- **Performance:** a página não carrega nenhum arquivo `.js` externo (os scripts são inline, ~9 KB), 1,03 MB no desktop e 640 KB no celular, LCP de 356/212 ms (CPU) e nenhuma tarefa longa. O problema está no peso morto: o `dist/` tem 33 MB e a logo de 147,6 KB é exibida a 87–192 px.
- **Responsivo:** nenhum overflow horizontal em 390 px, filtros e modal funcionam no toque. Falta tratar a safe-area do iPhone na barra fixa.
- **Brief:** três itens aprovados não entraram (ficha no modal, aviso de demonstração, link “Contato”/painel `nav-mega`).
- **Próximo passo:** corrigir o P1, os P2 de peso e os dois kickers; depois `$impeccable polish` para o fechamento.

---

## Achados por severidade

### P1 — Maior (corrigir antes de publicar)

#### 1. Miniaturas do modal sem nome acessível
- **Local:** `src/components/ProductDialog.astro:155–166`
- **Categoria:** Acessibilidade
- **O que é:** os botões de troca de foto são criados com `<img alt="">` dentro e nenhum `aria-label`.
- **Problema:** o leitor de tela anuncia “botão” sem dizer qual foto abre. O estado `aria-pressed` até existe, mas sem nome ele não ajuda.
- **Evidência:** no teste renderizado, as duas miniaturas retornaram `label: null`, `text: ""` e `imgAlt: ""`.
- **Padrão:** WCAG 2.1 AA — 4.1.2 (Nome, função, valor) e 1.1.1 (conteúdo não textual).
- **Correção:** `button.setAttribute('aria-label', \`Ver foto ${index + 1} de ${item.images.length}\`)`. A `alt` da imagem interna pode continuar vazia, porque o botão passa a ter nome.
- **Comando sugerido:** `$impeccable harden`
- **Se ficar como está:** quem usa leitor de tela não consegue escolher a segunda vista de nenhuma peça.

---

### P2 — Menor (corrigir na próxima passada)

#### 2. Logo de 147,6 KB exibida a 87–192 px
- **Local:** `src/components/Header.astro:16–20`, `src/components/Footer.astro:31–35`
- **Categoria:** Performance
- **O que é:** o PNG processado tem 594×297 px e 147,6 KB, mas é mostrado com 44 px (celular) a 96 px (rodapé) de altura.
- **Problema:** a maior parte dos pixels nunca aparece; a logo é a segunda maior imagem da página e está no topo, competindo com o hero.
- **Evidência:** `perf.mjs` → “oversized images: logo 594px for 88/112/192”, “largest image 147,8 KiB” no celular.
- **Correção:** usar `<Image>` do Astro para a logo com `widths={[96, 192, 384]}` e `sizes` por uso (ou gerar duas versões no `prepare-logo.mjs`). Mantém a transparência e deve cair para 10–30 KB.
- **Comando sugerido:** `$impeccable optimize`
- **Se ficar como está:** ~120 KB baixados à toa em toda visita, justamente na primeira dobra.

#### 3. Build de 33 MB com as fotos originais
- **Local:** `src/components/Collection.astro:49`, `src/components/Covers.astro`
- **Categoria:** Performance / entrega
- **O que é:** o link de cada peça usa `product.images[0].src`, que no build aponta para o JPG original. Isso faz o Vite copiar as 15 fotos de capa dos produtos para `dist/`.
- **Problema:** o `dist/` fecha em 33 MB e 134 arquivos. Sem JavaScript, clicar numa peça baixa o original (até 4,68 MB, `capa_canguru.jpg`).
- **Evidência:** `dist` = 33,0 MB; maiores arquivos: `capa_canguru.jpg` 4,68 MB, `IMG_1787.jpg` 2,2 MB. A página em si não carrega esses arquivos.
- **Correção:** gerar com `getImage()` um fallback de ~1.200 px em WebP por produto e usar essa URL no `href`. Alternativa mais simples: apontar o `href` para `#` e deixar o modal assumir, aceitando o link sem JS — mas aí o fallback desaparece.
- **Comando sugerido:** `$impeccable optimize`
- **Se ficar como está:** o site funciona, mas o deploy carrega 30 MB de sobra e um clique sem JS pode travar no celular.

#### 4. Dois kickers repetidos acima de títulos
- **Local:** `src/components/Hero.astro:30` (“Couro gravado · Country”) e `src/components/DetailBand.astro:10` (“Acabamento”)
- **Categoria:** Integridade / qualidade de design
- **O que é:** etiquetas maiúsculas, pequenas e espaçadas, empilhadas acima do título. O detector do Impeccable marca as duas (`hero-eyebrow-chip`, `kicker-above-heading`) como padrão de página gerada.
- **Problema:** o primeiro elemento da página não é a marca nem o título, é um rótulo decorativo; “Acabamento” repete o que o título e o texto já dizem.
- **Correção:** remover os dois. Se as palavras importarem, dobrá-las no título ou no parágrafo (“Correias de couro gravado…”).
- **Comando sugerido:** `$impeccable distill`
- **Se ficar como está:** a página perde personalidade no ponto mais visível.

#### 5. A faixa escura tem metade clara
- **Local:** `src/components/DetailBand.astro:22–33`
- **Categoria:** UX / direção visual
- **O que é:** o brief pedia “foto escura em sangria” para o bloco `dark-band`; a foto escolhida (`6.jpg`) é um cinto claro sobre tecido floral claro.
- **Problema:** no desktop, o bloco vira 40% escuro + 60% claro; o contraste de ritmo que o `dark-band` deveria criar não acontece.
- **Correção:** ou aceitar a foto clara e mudar o bloco para “faixa de imagem” (sem fingir que é escura), ou aplicar um scrim chapado de `ink` sobre a foto (sem gradiente, respeitando o brief) para ela pertencer ao bloco. Escolher uma foto mais escura do acervo não resolve: todas foram feitas no mesmo fundo floral.
- **Comando sugerido:** `$impeccable polish`
- **Se ficar como está:** a seção mais forte do brief fica a mais fraca da página.

#### 6. Barra fixa do WhatsApp sem safe-area
- **Local:** `src/pages/index.astro:28–34`
- **Categoria:** Responsivo
- **O que é:** a barra fixa tem `p-3` (12 px) e nada de `env(safe-area-inset-bottom)`.
- **Problema:** em iPhone com home indicator, os 34 px inferiores ficam sob o indicador; o botão de 48 px sobe só 12 px do fundo e é parcialmente encoberto.
- **Evidência:** no teste renderizado, `padding-bottom: 12px` e `bottom: 844` (flush com a viewport).
- **Correção:** `padding-bottom: max(0.75rem, env(safe-area-inset-bottom))` na barra e aumentar o `pb` do rodapé na mesma medida.
- **Comando sugerido:** `$impeccable adapt`
- **Se ficar como está:** no iPhone, a ação principal fica desconfortável de tocar.

#### 7. Itens aprovados no brief que não entraram
- **Local:** `src/components/Header.astro:5–9`, `src/components/ProductDialog.astro`, `src/components/Footer.astro`
- **Categoria:** Conteúdo / escopo
- **O que falta:**
  1. **Ficha no modal** — o brief pede largura, gravação e fivela; hoje só há a etiqueta (“Correia · 3,8 cm”) e uma linha.
  2. **Aviso de demonstração no rodapé** — o brief manda avisar que é demonstração; não existe.
  3. **“Contato” na barra e painel `nav-mega`** — a barra tem Coleção/Gravação/Capas; o brief pedia Coleção · Gravação · Contato e, no desktop, um painel com três colunas e cartão de foto.
- **Problema:** a página ficou mais enxuta que o combinado sem você ter pedido. O item 1 é o que mais pesa: o modal não entrega a informação que justifica abri-lo.
- **Correção:** adicionar a ficha como `<dl>` (largura, gravação, fivela) por produto; decidir o aviso de demonstração; adicionar “Contato” e decidir se o painel `nav-mega` entra ou se o brief é atualizado.
- **Comando sugerido:** `$impeccable harden` + `$impeccable layout`
- **Se ficar como está:** o modal continua sendo só “foto grande + WhatsApp”, e o brief deixa de ser a fonte de verdade.

---

### P3 — Polimento

#### 8. `<img src="">` no modal
- **Local:** `src/components/ProductDialog.astro:45`
- **Categoria:** Integridade
- **O que é:** a imagem grande nasce com `src=""` e só recebe URL ao abrir.
- **Problema:** HTML inválido e risco de requisição/broken icon antes da abertura. O detector marca como `broken-image`.
- **Correção:** remover o atributo `src` do HTML (o JS preenche antes de `showModal()`) ou usar o primeiro produto renderizado no servidor.
- **Comando sugerido:** `$impeccable harden`
- **Se ficar como está:** nenhum usuário vê, mas o HTML fica tecnicamente quebrado.

#### 9. 215 KB de `client.js` do React emitidos sem uso
- **Local:** `astro.config.mjs` (integração `react()`), `dist/_astro/client.*.js`
- **Categoria:** Performance / limpeza
- **O que é:** o build gera um chunk de 215,1 KB com `react-dom`, mas o HTML não o referencia.
- **Problema:** não pesa no carregamento, mas infla o deploy e confunde quem for manter o projeto. Nenhum componente React é usado.
- **Correção:** manter o React como dependência da stack, mas tirar `react()` do `astro.config.mjs` até existir uma ilha React (ou confirmar com você, porque o AGENTS fixa React na stack).
- **Comando sugerido:** `$impeccable optimize`
- **Se ficar como está:** funciona; é só peso e ruído.

#### 10. Fontes do Google bloqueiam a renderização e geram CLS 0,033
- **Local:** `src/layouts/Layout.astro:25–31`
- **Categoria:** Performance
- **O que é:** duas famílias (EB Garamond e Jost) vêm por `<link>` externo com `display=swap`.
- **Problema:** o CSS do Google é render-blocking e a troca de fonte desloca o texto (CLS 0,033 no desktop; 0 no celular).
- **Correção:** auto-hospedar os WOFF2 (sem dependência nova) com `font-display: swap` e ajuste de métricas, ou aceitar o CLS (já abaixo do limite de 0,1).
- **Comando sugerido:** `$impeccable optimize`
- **Se ficar como está:** passa no orçamento; é só margem.

#### 11. Grupo de filtros sem rótulo acessível
- **Local:** `src/components/Collection.astro:30`
- **Categoria:** Acessibilidade
- **O que é:** o contêiner dos chips é um `<div>` sem `role="group"` nem nome.
- **Problema:** ao navegar por leitor de tela, os botões aparecem soltos, sem dizer que filtram a coleção.
- **Correção:** `role="group" aria-label="Filtrar a coleção por padrão"` no contêiner.
- **Comando sugerido:** `$impeccable harden`
- **Se ficar como está:** quem usa leitor de tela entende os chips, mas não o conjunto.

---

## Crítica de UX

**O que funciona**
- O hero faz o trabalho em uma tela: foto grande, título legível, uma ação principal e uma secundária. A caixa de texto sobre a foto é a decisão certa para as fotos disponíveis.
- A grade é honesta: uma foto por peça, nome embaixo, filtro por padrão. No desktop, a densidade é o conteúdo, como o brief queria.
- O rodapé escuro com a logo invertida fecha a página com peso de marca.
- O modal nativo mantém o foco preso, ESC fecha, o clique no fundo fecha e o foco volta para o card. Testado.

**O que atrapalha**
- **A seção “O desenho no couro” é a mais fraca.** O brief pedia um close-up grande; a implementação mostra duas fotos verticais estreitas e um texto corrido. O momento `picture-develops` é sutil demais para carregar a seção sozinho.
- **No celular, os nomes das peças quebram em 3 linhas** na grade de 2 colunas (“Correia 3,8 Balaiado Duas Costuras”). Funciona, mas a leitura fica picada. Nomes comerciais mais curtos resolveriam melhor que mudar o layout.
- **O modal no celular é quase uma folha cheia:** a foto ocupa 477 px, o botão de WhatsApp fica abaixo da dobra e a pessoa rola para achar a ação. Aceitável, mas vale testar com o cliente.
- **A barra fixa inferior duplica o CTA do hero** no celular. É o que o brief pede; só registrar que são dois botões iguais na primeira tela.
- **A faixa escura** (achado 5) é o ponto onde a página perde o ritmo.
- **O contador “12 peças”** fica longe do título no desktop e muda com o filtro; bom para orientar, mas a posição no canto direito o deixa solto.

---

## Padrões e questões sistêmicas

1. **Decoração que o brief não pediu:** dois kickers e uma etiqueta de seção. Não é um deslize isolado; é um reflexo de “preencher o topo” que o detector identifica. Remover os dois resolve o padrão.
2. **Otimização parou no `<Image>`:** as imagens exibidas estão ótimas, mas o caminho de fallback (`href` para o original) e a logo ficaram fora do pipeline. O mesmo `getImage` que já é usado no modal resolve os dois.
3. **O brief foi cumprido em 90%:** o que falta (ficha, aviso, nav) é pequeno e localizado, mas precisa da sua decisão porque envolve conteúdo e escopo, não só código.

---

## Pontos positivos

- Fotos, logo e número reais; zero conteúdo inventado, zero preço, zero promessa de prazo/garantia.
- `lang="pt-BR"`, skip link, landmarks, `<dialog>` nativo, `aria-pressed` nos filtros, `aria-live` na contagem, alt descritivo em todas as fotos.
- Alternativa real para `prefers-reduced-motion` (a foto aparece sem animação, não fica invisível).
- Filtro é progressive enhancement: sem JS, a grade completa aparece e o filtro não.
- Astro `<Image>` com WebP, `widths`, `sizes`, lazy abaixo da dobra e `fetchpriority` no hero.
- 0 KB de JS no carregamento, 0 tarefas longas, 0 requisições quebradas, 0 overflow horizontal.
- Contraste AA em todos os pares de texto medidos.

---

## Ações recomendadas (em ordem)

1. **[P1] `$impeccable harden`** — nome acessível nas miniaturas e rótulo no grupo de filtros.
2. **[P2] `$impeccable optimize`** — logo em `srcset`, fallback das peças em 1.200 px WebP e remoção do chunk React sem uso.
3. **[P2] `$impeccable distill`** — remover os dois kickers.
4. **[P2] `$impeccable polish`** — resolver a faixa escura e completar a ficha do modal.
5. **[P2] `$impeccable adapt`** — safe-area na barra fixa e no rodapé.
6. **[P3] `$impeccable harden`** — tirar o `src=""` do modal.
7. **[P3] `$impeccable optimize`** — auto-hospedar as fontes (opcional).
8. **`$impeccable polish`** — fechamento final depois das correções.

Você pode pedir para eu rodar uma por vez, todas de uma vez, ou na ordem que preferir.

Depois das correções, rode `$impeccable audit` de novo para ver a nota subir.

---

## Decisões que dependem de você

1. Quais itens acima corrigir agora (posso fazer todos os P1/P2, só o P1, ou item por item).
2. **Aviso de demonstração:** entra no rodapé ou o brief deve ser atualizado para removê-lo? Recomendo não colocar na versão de demonstração para o cliente; se for uma entrega de teste, entra.
3. **Nomes comerciais:** “Correia 3,8 com Placas” continua descritivo; os demais vieram das suas referências. Confirma todos?
4. **Costura:** posso descrever como “feita à mão” ou mantenho só “costura aparente”? (Hoje está só “costura aparente”.)
5. **`nav-mega`:** construir o painel do brief ou simplificar o brief para a barra atual?
