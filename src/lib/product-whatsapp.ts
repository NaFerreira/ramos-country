import { getImage } from 'astro:assets';
import type { Product } from '../data/products';
import { whatsapp } from '../data/site';

export async function productWhatsapp(product: Product, base: URL | undefined) {
  // JPEG público: formato que o WhatsApp busca para montar a pré-visualização da foto.
  // A base vem de Astro.url: no build é o domínio do site; em dev, o localhost.
  const image = await getImage({ src: product.images[0], width: 960, format: 'jpg', quality: 80 });
  const photoUrl = base ? new URL(image.src, base).href : image.src;
  const message = `Olá! Vi a peça ${product.name} no site e queria saber mais.`;
  return { photoUrl, href: whatsapp(`${message} ${photoUrl}`) };
}
