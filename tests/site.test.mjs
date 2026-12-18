import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const BASE = '/';

const html = await readFile(join(dist, 'index.html'), 'utf8');

const tagsOf = (name) =>
  [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'gi'))].map((m) => m[0]);

const attrOf = (tag, name) => {
  const match = tag.match(new RegExp(`\\s${name}="([^"]*)"`, 'i'));
  return match ? match[1] : null;
};

const exists = async (path) => {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
};

const localPathOf = (url) => {
  const clean = decodeURIComponent(url.split('#')[0].split('?')[0]);
  const relative = clean.slice(BASE.length);
  return join(dist, relative === '' || relative.endsWith('/') ? `${relative}index.html` : relative);
};

const anchors = tagsOf('a');
const images = tagsOf('img');
const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

test('o build gerou a página inicial', async () => {
  assert.ok(await exists(join(dist, 'index.html')));
});

test('o CNAME do domínio próprio vai para o build', async () => {
  const cname = await readFile(join(dist, 'CNAME'), 'utf8');
  assert.equal(cname.trim(), 'www.ramoscountry.com.br');
});

test('assets apontam para a raiz do domínio, sem o nome do repositório', () => {
  assert.ok(html.includes('href="/_astro/'), 'CSS não está apontando para /_astro/');
  assert.ok(!html.includes('/ramos-country/'), 'referência antiga a /ramos-country/ no HTML');
});

test('cada peça mostra só as próprias fotos no modal', async () => {
  const match = html.match(/<script type="application\/json" id="catalog-data">([\s\S]*?)<\/script>/);
  assert.ok(match, 'dados do catálogo não encontrados');
  const catalog = JSON.parse(match[1]);
  const byId = Object.fromEntries(catalog.map((item) => [item.id, item]));

  const pbr = byId['medalhado-pbr'].images.map((i) => i.src);
  const lisa = byId['lisa'].images.map((i) => i.src);
  assert.ok(
    pbr.every((src) => !lisa.includes(src)),
    'Medalhado PBR e Correia 3,8 Lisa compartilham uma foto',
  );
  assert.ok(lisa.length >= 1 && pbr.length >= 1);
});

test('catálogo tem a categoria Largos e os três modelos largos', () => {
  assert.ok(html.includes('data-filter="largo"'), 'filtro Largos não foi gerado');
  assert.equal((html.match(/data-large="true"/g) ?? []).length, 3, 'esperava 3 modelos largos');
  assert.ok(html.includes('Correia Larga Preta'));
  assert.ok(html.includes('Cinto Largo com Placas'));
  assert.ok(html.includes('Largo Arabesco Duas Costuras'));
  assert.ok(!html.includes('Correia 3,8 Arabesco Preta'), 'nome antigo ainda aparece');
  assert.ok(!html.includes('Correia 3,8 com Placas'), 'nome antigo ainda aparece');
});

test('nenhum link tem href vazio ou apenas "#"', () => {
  for (const tag of anchors) {
    const href = attrOf(tag, 'href');
    assert.ok(href !== null, `link sem href: ${tag}`);
    assert.ok(href.trim() !== '' && href.trim() !== '#', `href inválido: ${tag}`);
  }
});

test('todas as âncoras internas apontam para um id existente', () => {
  for (const tag of anchors) {
    const href = attrOf(tag, 'href');
    if (!href.startsWith('#')) continue;
    assert.ok(ids.has(href.slice(1)), `âncora sem destino: ${href}`);
  }
});

test('links internos do site apontam para arquivos existentes', async () => {
  for (const tag of anchors) {
    const href = attrOf(tag, 'href');
    if (!href.startsWith(BASE)) continue;
    assert.ok(await exists(localPathOf(href)), `arquivo não encontrado: ${href}`);
  }
});

test('links que abrem em nova aba têm rel="noopener noreferrer"', () => {
  for (const tag of anchors) {
    if (attrOf(tag, 'target') !== '_blank') continue;
    const rel = (attrOf(tag, 'rel') ?? '').split(/\s+/);
    assert.ok(rel.includes('noopener'), `falta noopener: ${tag}`);
    assert.ok(rel.includes('noreferrer'), `falta noreferrer: ${tag}`);
  }
});

test('links de WhatsApp têm número válido', () => {
  const whatsapp = anchors
    .map((tag) => attrOf(tag, 'href'))
    .filter((href) => href.includes('wa.me/'));
  assert.ok(whatsapp.length > 0, 'nenhum link de WhatsApp encontrado');
  for (const href of whatsapp) {
    assert.match(href, /wa\.me\/\d{12,13}\?text=/, `link de WhatsApp malformado: ${href}`);
  }
});

test('cada peça do catálogo tem botão de WhatsApp com a foto pública só no modal', async () => {
  const match = html.match(/<script type="application\/json" id="catalog-data">([\s\S]*?)<\/script>/);
  assert.ok(match, 'dados do catálogo não encontrados');
  const catalog = JSON.parse(match[1]);
  assert.equal(catalog.length, 15, 'esperava 15 peças no catálogo');

  for (const item of catalog) {
    assert.match(
      item.whatsapp,
      /^https:\/\/wa\.me\/\d{12,13}\?text=/,
      `link de WhatsApp inválido em ${item.id}`,
    );
    const text = decodeURIComponent(item.whatsapp.split('?text=')[1] ?? '');
    assert.ok(
      text.startsWith(`Olá! Vi a peça ${item.name} no site e queria saber mais.`),
      `modal de ${item.id} sem mensagem própria`,
    );

    const imageUrl = text.split(' ').pop();
    assert.match(
      imageUrl,
      /^https:\/\/www\.ramoscountry\.com\.br\/_astro\/.+\.jpe?g$/,
      `foto pública ausente ou inválida em ${item.id}: ${imageUrl}`,
    );
    assert.equal(
      item.photoUrl,
      imageUrl,
      `foto do compartilhamento divergente em ${item.id}`,
    );
    assert.ok(
      await exists(join(dist, decodeURIComponent(new URL(imageUrl).pathname))),
      `foto do link não existe no build: ${imageUrl}`,
    );
  }

  assert.ok(html.includes('canShare'), 'script do modal sem compartilhamento de arquivo');
  assert.ok(html.includes('navigator') && html.includes('.share('), 'script do modal sem navigator.share');

  const productAnchors = anchors
    .map((tag) => attrOf(tag, 'href'))
    .filter((href) => href.startsWith('https://wa.me/'))
    .map((href) => decodeURIComponent(href.split('?text=')[1] ?? ''))
    .filter((text) => text.startsWith('Olá! Vi a peça'));
  assert.equal(productAnchors.length, 0, 'o botão da peça deve ficar só no modal, não nos cartões');
});

test('todas as imagens têm src e atributo alt', async () => {
  for (const tag of images) {
    if (tag.includes('id="pd-image"')) continue;
    const src = attrOf(tag, 'src');
    assert.ok(src && src.trim() !== '', `imagem sem src: ${tag}`);
    assert.ok(attrOf(tag, 'alt') !== null, `imagem sem alt: ${src}`);
  }
});

test('todas as imagens do site existem no build', async () => {
  for (const tag of images) {
    const src = attrOf(tag, 'src');
    if (!src || !src.startsWith(BASE)) continue;
    assert.ok(await exists(localPathOf(src)), `imagem não encontrada: ${src}`);
  }
});
