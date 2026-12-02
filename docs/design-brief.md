# Brief de design — Ramos Country

**Etapa 1 do fluxo (Taste Skill).** Este documento define a direção visual da landing page. Nada de código foi escrito ainda. A implementação só começa depois da sua aprovação.

---

## 1. O projeto

**O que é:** uma página única de vitrine para os produtos de couro da Ramos Country — correias (cintos) e capas de celular — com contato por WhatsApp ao final. Sem preços, sem carrinho, sem checkout.

> **Marca corrigida pelo cliente:** o nome é **Ramos Country** (Carvalhos Country era o nome antigo). A logo “RAMOS COUNTRY” é a marca.

**O que ela precisa provar em 10 segundos:** que o couro é gravado, costurado e montado com acabamento de oficina, e que a variedade é grande (12 modelos de correia e 3 de capa, com 24 fotos disponíveis).

**Ação principal (única):** falar no WhatsApp.
Texto do botão, igual em todos os lugares: **“Falar no WhatsApp”**.
Número confirmado: **+55 17 98815-6698** (`5517988156698`).
Ação secundária do hero: **“Ver a coleção”** (âncora para a grade).

**Público:** quem já gosta do universo country e procura peça de couro com gravação — vaqueiro, competidor de marcha, público de rodeio, presente. Não é público de luxo europeu; é público que reconhece arabesco, balaiado e medalhão.

**Classificação na skill:** `page type: product` · `site-kind: other`.
Isso significa: fotos reais lideram, sem efeito, sem shader, sem cena 3D, sem gradiente, sem grain, sem carrossel automático.

---

## 2. Ficha de fatos

Só entra na página o que está comprovado pela foto, pela referência ou pela sua fala. O que falta fica de fora — não preencho com invenção.

### Confirmado pelas imagens
- Correias de couro gravado, com costura aparente e fivelas metálicas trabalhadas.
- Larguras citadas nas referências: **3,8 cm** e **3,5 cm**.
- Padrões: arabesco, arabesco costurado, balaiado, duas costuras, medalhado, liso.
- Temas gravados: cavalo, cena campeira, PBR, Mangalarga Marchador.
- Linha infantil: fivela boiadeira e muladeiro.
- Capas de celular em três versões: **simples**, **com campeira (faca inclusa)** e **com bainha (sem canivete)**. Todas com botão de pressão e forro (o forro vermelho aparece na foto).
- 12 modelos de correia, 3 de capa. Cada modelo tem mais de uma foto (frente, lateral, detalhe).

### A confirmar com você (não bloqueia o desenho)
1. ~~Número de WhatsApp~~ — confirmado: `5517988156698`.
2. Se a costura é feita à mão ou em máquina — hoje a copy diz apenas “costura aparente”.
3. Se há venda sob encomenda / personalização de iniciais.
4. Nomes comerciais definitivos (usei os nomes das suas referências, normalizados).
5. Se “PBR” e “Mangalarga Marchador” podem aparecer no site como tema das peças (são marcas de terceiros).

---

## 3. Conceito visual: **oficina editorial**

A página não imita site de moda nem site de agro. Ela parece uma **mesa de oficina bem organizada**: papel quente, couro em escala grande, tipografia serifada de livro, muito espaço vazio entre as coisas. O contraste que segura a identidade é este:

> **Couro bruto e gravação detalhada** × **papel claro e tipografia calma**.

A logo “RAMOS COUNTRY” é western, pesada e com desgaste. Ela **não** vira o título da página — vira **selo**, pequena na barra e no rodapé, como carimbo de oficina. O título é serifado e editorial. Assim a marca aparece sem transformar o site em pastiche de rodeio.

**Por que isso não é genérico:** o comum seria fundo escuro + madeira + fonte western + textura de couro em tudo. Aqui o fundo é claro, a tipografia é de livro e as únicas texturas são as das fotos reais. O luxo vem do espaço e da escala, não do efeito.

---

## 4. Paleta

Deal da skill: `limewash-ochre`. Fundo de cal com ocre — responde direto à cor do couro curtido e ao papel da oficina.

| Token | Hex | Uso |
|---|---|---|
| `bg` | `#f4efe5` | fundo da página |
| `surface` | `#e7dfcf` | faixas e cartões |
| `ink` | `#29251e` | texto principal |
| `muted` | `#675e51` | texto de apoio |
| `accent` | `#8c6418` | ocre: links, detalhes, foco |
| `inv-bg` | `#29251e` | faixa escura |
| `inv-surface` | `#35312a` | cartões na faixa escura |
| `inv-ink` | `#f4efe5` | texto na faixa escura |
| `inv-muted` | `#a09b92` | apoio na faixa escura |

Contraste conferido (WCAG):
- branco sobre ocre: **5,31** ✓
- ocre sobre o fundo: **4,64** ✓ (passa AA, mas só em texto normal; nunca em texto pequeno sobre `surface`)
- texto de apoio sobre o fundo: **5,56** ✓
- texto invertido sobre a faixa escura: **13,30** ✓

**Uma única cor de destaque.** Nada de segunda cor, nada de dourado metálico em botão. O ocre é a cor do couro claro e aparece pouco: link, sublinhado, foco de teclado.

---

## 5. Tipografia

Pairing da skill: **EB Garamond** (títulos) + **Jost** (texto). Ambas no Google Fonts, carregadas com `display=swap` e só os pesos usados.

- **Títulos:** EB Garamond 400, tracking −1,2%, `sentence case` (“A gravação que muda a peça”, não “A GRAVAÇÃO…”).
- **Texto:** Jost 400, 17–18 px, entrelinha 1,6, medida máxima de 62 caracteres.
- **Rótulos e botões:** Jost 500, 14 px, leve espaçamento entre letras.
- **Números e medidas:** Jost 500 (`3,8 cm`, `12 modelos`).

Escala: h1 `80/44 px` (desktop/mobile), h2 `48/32`, h3 `24/20`, texto `18/17`. No hero o h1 tem no máximo 3 linhas e 32 caracteres.

**Por que Jost e não uma sans geométrica qualquer:** Jost tem desenho de sinalização, um pouco alemão, seco. Ao lado da Garamond ela impede o clima “romântico” e mantém o tom de oficina.

---

## 6. Dials

| Dial | Valor | O que significa na prática |
|---|---|---|
| **VARIANCE** | **6 / 10** | hero com a foto sangrando e o texto em caixa deslocada; uma seção em `split` assimétrico. A grade do catálogo é regular de propósito — é um mostruário. |
| **MOTION** | **3 / 10** | entrada do hero uma vez; um único momento (`picture-develops`); hover e pressed em botões, links e cartões. Nada de parallax, nada de loop, nada de carrossel. |
| **DENSITY** | **4 / 10** | uma ideia por tela, 96–128 px entre seções, 3 fotos por linha no máximo. A grade de produtos é o único lugar denso — e é o lugar onde a densidade é o conteúdo. |

---

## 7. Plano da página

**Linha 1 — tipo:** product (site-kind other)
**Linha 2 — deal:** palette `limewash-ochre` · type `garamond` (EB Garamond + Jost) · radius `soft` · hero `photo` · nav `nav-mega` · footer `footer-dark` · close `close-word` · rhythm `dark-band` · buttons `pill` · mark: **logo do cliente no lugar do símbolo**.
*Por que a paleta serve ao cliente:* o fundo de cal quente e o ocre são as cores do couro claro e do papel de molde; nenhuma cor compete com o produto.

| # | Seção | A ideia | Imagem (tipo) | Telas |
|---|---|---|---|---|
| 0 | `nav` | barra fixa e opaca: selo + Coleção · Gravação · Contato + botão WhatsApp | — | — |
| 1 | `hero` | “Cintos e capas em couro” sobre a melhor foto de correia, em escala grande | correia inteira (objeto) | 1 |
| 2 | `coleção` | a grade completa: 15 modelos, filtro Todas/Correias/Capas, cada peça abre detalhe | 15 fotos, uma por modelo (objeto) | 2 |
| 3 | `gravação` | o desenho no couro: arabesco, balaiado, medalhão — close-up grande | detalhe da gravação (parte) | 1 |
| 4 | `capas` | as três versões: simples, campeira, bainha — o que muda entre elas | capa campeira em uso (uso) | 1 |
| 5 | `faixa escura` | “O detalhe que muda a peça”: foto escura em sangria, texto curto | close-up noturno da correia (parte) | 1 |
| 6 | `fechamento` | uma frase + “Falar no WhatsApp” + nome da marca em grande | tipografia + selo | 1 |

**Total:** ~7 telas. Página curta e cheia, não oito seções pela metade.

### Regras de composição
- A correia inteira aparece em **três seções no máximo** (hero, grade, faixa escura) — nunca a mesma foto duas vezes.
- Entre a grade e a seção de capas a página respira com uma faixa de texto curta; duas grades seguidas não acontecem.
- A faixa escura (`dark-band`) fica no terço final e segura a foto mais forte.
- O fechamento não é um bloco novo: é a primeira linha do rodapé (`footer.closing`), como manda a skill.
- A terça parte final é calma: uma foto, uma frase, o botão.

---

## 8. Momento e movimento

**Momento escolhido:** `picture-develops`, na seção **gravação**.

A foto grande do close-up “revela” ao entrar na tela: primeiro um cinza claro, depois os tons escuros, depois a cor, com um zoom mínimo de 1.03. Leva ~1,6 s e acontece uma vez. É a metáfora certa para couro gravado — a imagem se forma como uma impressão. Não é enfeite: é a única coisa da página que “acontece”.

**O que existe além dele:**
- entrada do hero (uma vez, no carregamento);
- hover: botão sobe 2 px, cartão da grade levanta 2 px e a foto dá zoom de 1.03;
- foco de teclado visível em tudo (contorno ocre de 2 px);
- `prefers-reduced-motion`: nada se move, nada fica escondido, o momento aparece já revelado.

**O que não existe:** parallax, scroll-jacking, texto que digita, contador, carrossel automático, vídeo de fundo.

---

## 9. Voz e copy

**Registro:** seco e concreto. Fala de couro, medida, desenho e uso. Sem “elegância”, “exclusividade”, “paixão pelo que faz”.

```
Voz: técnico-seco, com calor de oficina
Pares: exato, não frio; seguro, não vendedor
Pessoa: "você" para o que a pessoa leva; "a gente" para o trabalho
Frases: 8 a 16 palavras; uma longa por seção, onde explica
Humor: nenhum no hero e no contato
Palavras da casa: correia, capa, campeira, bainha, gravação, arabesco, balaiado, medalhão
Nunca: palavra de virtude sobre nós, trocadilho com o nome, promessa sem foto
```

### Copy proposta (para sua aprovação)

- **H1:** `Cintos e capas em couro`
- **Linha de apoio:** `Correias gravadas de 3,5 e 3,8 cm, capas de celular com campeira ou bainha. Cada peça com sua gravação.`
- **Fatos do hero:** `12 modelos de correia` · `3 modelos de capa` · `3,5 e 3,8 cm`
- **H2 da coleção:** `A coleção`
- **H2 da gravação:** `O desenho no couro`
- **H2 das capas:** `Três capas, três usos`
- **H2 da faixa escura:** `O detalhe que muda a peça`
- **H2 do fechamento:** `Escolha o modelo. O resto a gente conversa.`
- **Botões:** `Ver a coleção` · `Falar no WhatsApp` · `Ver detalhes`
- **Microcopy do modal:** `Fale com a gente para saber medidas, cores e disponibilidade.`
- **Mensagem pré-preenchida do WhatsApp:** `Olá! Vi a [nome da peça] no site e queria saber mais.`

Nada disso afirma prazo, preço, garantia, entrega ou origem. Quando você me passar esses dados, eles entram — e só então.

---

## 10. Imagens

- Todas as fotos de correia foram feitas no mesmo fundo floral claro, na vertical (3:4). Isso é uma vantagem: a grade fica uniforme sem precisar mexer na cor.
- **Grade:** proporção 3:4, `object-fit: cover`, fundo da página aparecendo nas bordas; sem moldura, sem sombra, sem legenda embaixo (o nome fica dentro do cartão, sobre o fundo, não sobre a foto).
- **Hero:** foto em sangria, recorte 16:9 com `object-position` ajustado para a fivela e o desenho; texto em caixa sólida `bg` sobre a área calma.
- **Faixa escura:** recorte fechado no detalhe, com o fundo escuro da própria página em volta.
- **Processamento:** `<Image>` do Astro, AVIF/WebP, `widths` de 400 a 1600 px, `sizes` correto por coluna, `lazy` em tudo menos o hero (`eager` + `fetchpriority="high"`).
- **Logo:** remover o fundo cinza com `sharp`, guardar PNG transparente em `src/images/logo.png` e gerar favicon 64×64. Se a logo inteira ficar ilegível no favicon, uso o chapéu recortado como marca.
- **Não entram no site:** `referencia_*` (têm texto sobreposto) e `ideias (2–5)` (são referência visual, não produto).

---

## 11. Componentes

**Barra (`nav-mega`):** fixa, opaca, 72 px, selo à esquerda; no desktop os links abrem um painel com três colunas de texto e um cartão de foto; no mobile, botão de menu que abre painel de tela cheia. O botão WhatsApp fica sempre visível no desktop e vira botão fixo de rodapé no mobile (mesmo texto de sempre).

**Grade da coleção:**
- 3 colunas no desktop, 2 no tablet, 1 no celular (a partir de 390 px, 2 colunas finas — decidir no build olhando a foto).
- Filtro: três botões (`Todas`, `Correias`, `Capas`) com `aria-pressed`; filtram com JS puro, sem recarregar.
- Cartão: foto 3:4, nome, uma linha (`Correia · 3,8 cm`), abrir detalhe.
- Contagem visível: `15 peças`.

**Modal de detalhe:** `<dialog>` nativo — foco preso, ESC fecha, clique no fundo fecha, retorno de foco ao cartão. Dentro: foto grande, galeria de 2–3 vistas do mesmo modelo, nome, uma linha descritiva, ficha (largura, gravação, fivela quando confirmado) e o botão de WhatsApp com a mensagem já preenchida. Sem preço, sem “adicionar ao carrinho”.

**Fechamento + rodapé (`close-word` + `footer-dark`):** frase, botão, depois a logo “Ramos Country” grande em off-white; embaixo, contato e o aviso de demonstração. Nenhum link falso: tudo aponta para âncoras reais ou para o WhatsApp.

---

## 12. Acessibilidade e desempenho

- Contraste conferido em todos os pares (seção 4).
- Alvo de toque mínimo de 44×44 px.
- Foco visível em botões, links, cartões e no fechamento do modal.
- Texto alternativo descritivo em toda foto (`Correia 3,8 Arabesco com fivela gravada, sobre tecido floral`).
- Hierarquia de títulos: um `h1`, `h2` por seção, `h3` nos cartões.
- Nada depende só de cor para funcionar.
- Meta de peso: página inicial abaixo de 350 KB de imagem acima da dobra; o resto carrega sob demanda.
- Build tem que passar em `npm run build` antes de o bloco ser considerado pronto.

---

## 13. O que evitar

1. **Fundo escuro com madeira e fonte western em tudo.** É o clichê do setor e apaga a logo.
2. **Textura de couro, grain, ruído ou gradiente no fundo.** A textura é a foto.
3. **Dourado metálico em botão ou borda.** O ocre é fosco, discreto.
4. **Preço, “a partir de”, carrinho, selo de frete grátis, prova social inventada.**
5. **Legenda embaixo de foto na grade.** O nome fica no cartão, não na imagem.
6. **Carrossel automático, parallax, contador, texto animado letra por letra.**
7. **Foto repetida em duas seções** ou a mesma vista em tamanhos diferentes.
8. **Logo esticada, com fundo cinza ou aplicada sobre foto.** Ela é selo, com margem em volta.
9. **Copy de virtude:** “paixão”, “exclusivo”, “feito para quem exige”. Nada disso é verificável.
10. **Página longa para parecer maior.** Sete telas cheias valem mais que doze vazias.

---

## 14. O que preciso de você para seguir

1. Aprovar esta direção (conceito, paleta, tipografia, estrutura e copy proposta).
2. ~~Número de WhatsApp real~~ — confirmado.
3. Confirmar se posso usar os nomes das referências como nomes comerciais.
4. Dizer se a costura pode ser descrita como “feita à mão” (hoje está só “costura aparente”).

Depois do “ok”, sigo para a implementação com PonyTail, valido com `npm run build` e só então rodo a auditoria do Impeccable em `docs/audit-report.md`.
