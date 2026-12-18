# Auditoria técnica e crítica de UX — Ramos Country

**Data da atualização:** 02/12/2026 (a auditoria original é de 01/12/2026)
**Escopo:** página única (`/`), Astro 7.4.13 + Tailwind CSS 4.3.5. O React foi removido (não havia nenhum componente React).
**Método da auditoria original:** detector do Impeccable, `perf.mjs` em 1440×900 e 390×844, capturas de tela, teste de interação e inspeção de código.
**Testes automatizados:** `node --test tests/` (13 testes, todos passando). Eles verificam links, âncoras, `rel` dos links externos, número do WhatsApp, `alt`, existência dos arquivos do build e, em cada peça, o botão do modal com a foto pública para compartilhar no WhatsApp.

Este documento registra o estado atual. A auditoria original apontava 11 itens. Abaixo está o que mudou e o que continua pendente.

---

## Ajuste de 18/12/2026 — botão de WhatsApp do modal com a foto da peça

- **Escopo:** só o botão dentro do modal de detalhe (aberto ao clicar na foto); os cartões do catálogo não têm botão próprio. No celular, o botão usa o compartilhamento nativo (Web Share API): a foto JPEG 960 px é baixada ao abrir o modal e enviada como arquivo no WhatsApp, com o texto da peça como legenda quando o aparelho aceita; o cliente escolhe o contato da loja. O `wa.me` não anexa arquivo; por isso, em navegador sem suporte a compartilhar arquivos (em geral no desktop), o botão mantém o link `wa.me` com a URL pública da foto como fallback.
- **Verificação:** `npm run build` passou; `node --test tests/` passou (13 testes, incluindo o teste que confere as 15 peças do modal, a mensagem, a foto pública existente no build, a foto do compartilhamento e a ausência de botões de peça nos cartões). No Chrome headless com Web Share simulado: o clique em "Falar no WhatsApp" chamou `navigator.share` com o arquivo `image/jpeg` da peça e o texto, sem abrir o link; com `canShare` desligado, o clique seguiu o link `wa.me` sem interferência; zero erros no console.
- **Pendente:** teste em celular real (Android/iOS) para confirmar o compartilhamento no WhatsApp e se a legenda acompanha a foto em cada aparelho.

## Correções que a auditoria pedia e que já foram feitas

| Item original | Situação |
|---|---|
| `<img src="">` no modal (P3) | Resolvido. A imagem do modal nasce sem `src` e o JS preenche ao abrir a peça. O teste considera essa exceção. |
| Chunk de 215 KB do React sem uso (P3) | Resolvido. O React foi removido do projeto. O build não gera mais nenhum `.js` em `_astro/`. |
| Faixa escura com metade clara (P2) | Resolvido de outra forma. A faixa agora mostra a foto da modelo, num quadro creme sem recorte. |
| WhatsApp do modal com `href="#"` (encontrado nos testes) | Resolvido. O link já aponta para o WhatsApp como endereço padrão. |
| `rel="noopener"` sem `noreferrer` (encontrado nos testes) | Resolvido. Todos os links com `target="_blank"` têm `rel="noopener noreferrer"`. |

## Pendências da auditoria original (ainda não feitas)

**Acessibilidade**
- **P1 — miniaturas do modal sem nome acessível.** Os botões de troca de foto (`ProductDialog.astro`) não têm `aria-label`.
- **P2 — grupo de filtros sem rótulo.** O contêiner dos chips (`Collection.astro`) não tem `role="group"` nem `aria-label`.
- **Cards da coleção.** O link envolve a imagem e o título. Falta `aria-haspopup="dialog"`.

**Performance**
- **P2 — logo de 594 px exibida a 44–96 px.** `Header.astro` e `Footer.astro` usam a imagem original, sem `<Image>` do Astro.
- **P2 — links da coleção apontam para o arquivo original.** Em `Collection.astro` e `Covers.astro`, o `href` usa `product.images[0].src`, que é a foto sem redimensionar. Um clique sem JS baixa até 4,6 MB.
- **P3 — fontes do Google Fonts bloqueiam a renderização.** Ainda é o carregamento padrão, em `Layout.astro`. Auto-hospedar é uma opção, se você quiser.

**Responsivo**
- **P2 — barra fixa do WhatsApp sem safe-area.** Em iPhone, a barra fica sob o indicador da tela. Falta `env(safe-area-inset-bottom)` em `index.astro`.

**Itens do briefing que ainda não entraram**
- **Ficha no modal.** O brief pede largura, gravação e fivela. O modal mostra só a etiqueta e uma linha.
- **Aviso de demonstração no rodapé.** Ainda não existe.
- **Link "Contato" na barra de navegação.** O menu tem Coleção, Gravação e Capas.
- **Painel `nav-mega` no desktop.** Não foi construído. Decidir se entra ou se o brief é atualizado.

## Decisões tomadas durante o desenvolvimento

- **Kickers no topo** ("Couro legítimo · Country" no hero e "Acabamento" na faixa): mantidos, por decisão sua.
- **Textos:** os textos do site foram atualizados conforme as suas instruções. Exemplo: "Correias gravadas e lisas de 3,5 e 3,8 cm", "Grade dos Cintos", "Gravação e Acabamento" e "Clicheria em diversos modelos".
- **Fotos de produto:** as fotos de estúdio têm fundo branco e foram tratadas com `mix-blend-multiply` sobre o creme. Nas capas e na coleção, o efeito está aplicado.
- **Faixa "O detalhe que muda a peça":** usa a foto da modelo (`modelo_cinto2.jpeg`) com o título e o texto aprovados. O quadro creme e a sombra foram removidos, e o traço de apoio foi removido junto com o cinto PBR.
- **Marca "PBR":** mantida no nome "Medalhado Despontado PBR", com a condição de confirmar com o cliente que ele pode usar a marca. **Pendente de confirmação.**
- **Capa Canguru:** "não acompanha canivete". A capa campeira "tem faca inclusa".
- **Localização e autoria:** "Fábrica Localizada em Barretos-SP" no rodapé, e "Criado por: Natan Ferreira" na barra inferior.

## Correções de fatos do relatório original

O relatório original estava errado em dois pontos:
- As fotos **não** estão sobre tecido floral. Elas estão sobre fundo branco de estúdio.
- O catálogo atual tem 15 peças: 12 correias e 3 capas. Os arquivos de foto de produto estão em `src/images/Cintos` (21 fotos) e `src/images/Capas` (3 fotos). Algumas peças usam mais de uma foto.

## Arquivos de apoio

- `assets/fotos-originais/`: 24 fotos sem tratamento. Não estão no repositório (ignoradas pelo `.gitignore`) e são a única cópia dos originais.
- `shots/`: capturas de tela de conferência. Também ignoradas pelo `.gitignore`.
