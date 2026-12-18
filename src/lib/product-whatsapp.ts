import { getImage } from 'astro:assets';
import type { Product } from '../data/products';
import { whatsapp } from '../data/site';

export async function productWhatsappHref(
  product: Product,
  base: URL | undefined,
): Promise<string> {
  // JPEG público: formato que o WhatsApp busca para montar a pré-visualização da foto.
  // A base vem de Astro.url: no build é o domínio do site; em dev, o localhost.
  const image = await getImage({ src: product.images[0], width: 960, format: 'jpg', quality: 80 });
  const imageUrl = base ? new URL(image.src, base).href : image.src;
  return whatsapp(`Olá! Vi a peça ${product.name} no site e queria saber mais. ${imageUrl}`);
}
