export const WHATSAPP_NUMBER = '5517988156698';
export const WHATSAPP_DISPLAY = '+55 17 98815-6698';

export function whatsapp(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_DEFAULT = whatsapp(
  'Olá! Vi o site da Ramos Country e queria saber mais sobre as peças.',
);
