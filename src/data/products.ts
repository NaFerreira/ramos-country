import type { ImageMetadata } from 'astro';

import belt1 from '../images/Cintos/1.jpg';
import belt2 from '../images/Cintos/2.jpg';
import belt3 from '../images/Cintos/3.jpg';
import belt4 from '../images/Cintos/4.jpg';
import belt4b from '../images/Cintos/4 B.jpg';
import belt5 from '../images/Cintos/5.jpg';
import belt5b from '../images/Cintos/5 B.jpg';
import belt6 from '../images/Cintos/6.jpg';
import belt6b from '../images/Cintos/6 B.jpg';
import belt7 from '../images/Cintos/7.jpg';
import belt8 from '../images/Cintos/8.jpg';
import belt9 from '../images/Cintos/9.jpg';
import belt10 from '../images/Cintos/10.jpg';
import belt11 from '../images/Cintos/11.jpg';
import belt12 from '../images/Cintos/12.jpg';
import belt1787 from '../images/Cintos/IMG_1787.jpg';
import belt1789 from '../images/Cintos/IMG_1789.jpg';
import belt1790 from '../images/Cintos/IMG_1790.jpg';
import belt1793 from '../images/Cintos/IMG_1793.jpg';
import belt1798 from '../images/Cintos/IMG_1798.jpg';
import belt1802 from '../images/Cintos/IMG_1802.jpg';
import capaSimples from '../images/Capas/capa_simples.jpg';
import capaCampeira from '../images/Capas/capa_campeira.jpg';
import capaCanguru from '../images/Capas/capa_canguru.jpg';

export const heroPhoto = belt2;
export const engravingPhotos = { main: belt1789, detail: belt3 };
export const bandPhoto = belt6;

export type Family = 'arabesco' | 'balaiado' | 'medalhao' | 'lisa' | 'muladeiro' | 'infantil';
export type Kind = 'correia' | 'capa';

export type Product = {
  id: string;
  name: string;
  kind: Kind;
  family?: Family;
  tag: string;
  description: string;
  alt: string;
  images: ImageMetadata[];
  imageAlts?: string[];
};

export const products: Product[] = [
  {
    id: 'arabesco',
    name: 'Correia 3,8 Arabesco',
    kind: 'correia',
    family: 'arabesco',
    tag: 'Correia · 3,8 cm',
    description:
      'Gravação floral corrida, costura aparente nas bordas e fivela prateada gravada.',
    alt: 'Correia 3,8 Arabesco em couro marrom, com gravação floral e fivela prateada',
    images: [belt1],
  },
  {
    id: 'arabesco-preta',
    name: 'Correia 3,8 Arabesco Preta',
    kind: 'correia',
    family: 'arabesco',
    tag: 'Correia · 3,8 cm',
    description:
      'A mesma gravação floral em couro preto, com costura clara e fivela prateada.',
    alt: 'Correia 3,8 Arabesco Preta em couro preto, com gravação floral e fivela prateada',
    images: [belt1787, belt1802],
  },
  {
    id: 'balaiado',
    name: 'Correia 3,8 Balaiado Duas Costuras',
    kind: 'correia',
    family: 'balaiado',
    tag: 'Correia · 3,8 cm',
    description: 'Trama em losango gravada no couro, com duas fileiras de costura.',
    alt: 'Correia 3,8 Balaiado Duas Costuras em couro marrom, com trama em losango',
    images: [belt5],
  },
  {
    id: 'balaiado-preta',
    name: 'Correia 3,8 Balaiado Preta',
    kind: 'correia',
    family: 'balaiado',
    tag: 'Correia · 3,8 cm',
    description: 'Trama balaiada em couro preto, duas costuras e fivela prateada.',
    alt: 'Correia 3,8 Balaiado Preta em couro preto, com trama em losango',
    images: [belt1790],
  },
  {
    id: 'medalhado-pbr',
    name: 'Medalhado Despontado PBR',
    kind: 'correia',
    family: 'medalhao',
    tag: 'Correia · PBR',
    description:
      'Faixa gravada com as letras PBR e trama em losango, fivela prateada trabalhada.',
    alt: 'Correia Medalhado Despontado PBR, com as letras PBR gravadas no couro',
    images: [belt4, belt1798],
  },
  {
    id: 'placas',
    name: 'Correia 3,8 com Placas',
    kind: 'correia',
    family: 'medalhao',
    tag: 'Correia · 3,8 cm',
    description: 'Gravação em setas, com duas placas metálicas em formato de losango.',
    alt: 'Correia 3,8 com Placas, gravação em setas e placas metálicas em losango',
    images: [belt4b],
  },
  {
    id: 'seis-medalhas',
    name: '6 Medalhas 3,8 Balaiado',
    kind: 'correia',
    family: 'medalhao',
    tag: 'Correia · 3,8 cm',
    description: 'Seis medalhas metálicas sobre a trama balaiada.',
    alt: 'Correia 6 Medalhas 3,8 Balaiado, com seis medalhas metálicas sobre o couro',
    images: [belt5b, belt6b],
  },
  {
    id: 'largo-arabesco',
    name: 'Largo Arabesco Duas Costuras',
    kind: 'correia',
    family: 'arabesco',
    tag: 'Correia · largo',
    description: 'Modelo largo, arabesco corrido e duas costuras.',
    alt: 'Correia larga com arabesco gravado e duas costuras',
    images: [belt7],
  },
  {
    id: 'infantil-boiadeira',
    name: 'Infantil Fivela Boiadeira',
    kind: 'correia',
    family: 'infantil',
    tag: 'Correia · infantil',
    description: 'Cena campeira gravada e fivela redonda com cabeça de cavalo.',
    alt: 'Correia infantil com cena campeira gravada e fivela redonda com cabeça de cavalo',
    images: [belt8],
  },
  {
    id: 'muladeiro',
    name: 'Muladeiro',
    kind: 'correia',
    family: 'muladeiro',
    tag: 'Correia · ilhoses',
    description: 'Couro escuro com ilhoses metálicos e fivela oval gravada.',
    alt: 'Correia Muladeiro em couro escuro, com ilhoses metálicos e fivela oval',
    images: [belt9, belt10],
  },
  {
    id: 'servico',
    name: 'Correia 3,5 Serviço',
    kind: 'correia',
    family: 'lisa',
    tag: 'Correia · 3,5 cm',
    description: 'Correia lisa de 3,5 cm, com fivela prateada simples.',
    alt: 'Correia 3,5 Serviço lisa em couro marrom, com fivela prateada',
    images: [belt11],
  },
  {
    id: 'lisa',
    name: 'Correia 3,8 Lisa',
    kind: 'correia',
    family: 'lisa',
    tag: 'Correia · 3,8 cm',
    description: 'Correia lisa de 3,8 cm, em couro marrom escuro ou preto.',
    alt: 'Correia 3,8 Lisa em couro, com fivela prateada',
    images: [belt12, belt1793],
    imageAlts: [
      'Correia 3,8 Lisa em couro marrom escuro, com fivela prateada',
      'Correia 3,8 Lisa em couro preto, com fivela prateada',
    ],
  },
  {
    id: 'capa-simples',
    name: 'Capa Celular Simples',
    kind: 'capa',
    tag: 'Capa · simples',
    description: 'Capa com aba e botão de pressão, gravação corrida no corpo.',
    alt: 'Capas de celular simples em couro gravado, com aba e botão de pressão',
    images: [capaSimples],
  },
  {
    id: 'capa-campeira',
    name: 'Capa Celular com Campeira',
    kind: 'capa',
    tag: 'Capa · campeira',
    description: 'Capa com campeira e faca inclusa, forro vermelho e botão de pressão.',
    alt: 'Capas de celular com campeira e faca inclusa, em couro gravado',
    images: [capaCampeira],
  },
  {
    id: 'capa-bainha',
    name: 'Capa Celular com Bainha',
    kind: 'capa',
    tag: 'Capa · bainha',
    description: 'Capa com bainha na frente, sem canivete, fechada por botão de pressão.',
    alt: 'Capas de celular com bainha na frente, em couro gravado e forro vermelho',
    images: [capaCanguru],
  },
];

export const belts = products.filter((product) => product.kind === 'correia');
export const covers = products.filter((product) => product.kind === 'capa');
